export const VERTEX_SHADER = `
attribute vec3 position;
attribute vec3 normal;
uniform vec3 offset;
uniform vec3 view;
uniform vec2 pose;
uniform vec2 frame;
varying vec3 facing;
varying vec3 point;

const float DISTANCE = 34.0;
const float NEAR = 10.0;
const float FAR = 60.0;

vec2 turn(vec2 value, float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return vec2(value.x * c - value.y * s, value.x * s + value.y * c);
}

vec3 place(vec3 value) {
  value.zx = turn(value.zx, view.y);
  value.yz = turn(value.yz, view.x);
  value.xy = turn(value.xy, view.z);
  return value;
}

vec3 posePart(vec3 value) {
  value.xy = turn(value.xy, pose.x);
  value.zx = turn(value.zx, pose.y);
  return value;
}

void main() {
  point = place(posePart(position) + offset) - vec3(0.0, 0.0, DISTANCE);
  facing = place(posePart(normal));

  float depth = (point.z * (FAR + NEAR) + 2.0 * FAR * NEAR) / (NEAR - FAR);
  gl_Position = vec4(point.xy * DISTANCE / frame, depth, -point.z);
}
`

export const FRAGMENT_SHADER = `
precision mediump float;
uniform vec4 material;
varying vec3 facing;
varying vec3 point;

const vec3 KEY = vec3(-0.42, 0.72, 0.55);
const vec3 FILL = vec3(0.8, 0.1, 0.6);

void main() {
  vec3 surface = normalize(facing);
  vec3 eye = normalize(-point);
  vec3 key = normalize(KEY);
  float sky = 0.5 + 0.5 * surface.y;
  float light = 0.34 + 0.2 * sky + 0.62 * max(dot(surface, key), 0.0)
    + 0.16 * max(dot(surface, normalize(FILL)), 0.0);
  float glint = pow(max(dot(surface, normalize(key + eye)), 0.0), 42.0);
  float rim = pow(1.0 - max(dot(surface, eye), 0.0), 3.0) * 0.22;
  vec3 base = pow(material.rgb, vec3(2.2));
  vec3 color = base * light + material.a * glint * 0.55 + rim * (0.3 + base);
  gl_FragColor = vec4(pow(color, vec3(1.0 / 2.2)), 1.0);
}
`
