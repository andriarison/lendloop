import {
  BYTES_PER_FLOAT,
  FLOATS_PER_VERTEX,
  NORMAL_OFFSET,
  PITCH_DEGREES,
  RADIANS_PER_DEGREE,
} from "./constants"
import { buildPart } from "./geometry"
import { type Accent, MATERIALS } from "./materials"
import { FRAGMENT_SHADER, VERTEX_SHADER } from "./shaders"
import {
  TOOL_SHAPES,
  type ToolName,
  type ToolPart,
  type ToolShape,
} from "./tool-parts"

type Mesh = { part: ToolPart; buffer: WebGLBuffer; vertexCount: number }
export type ToolView = { tool: ToolName; accent: Accent; turn: number }

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  return shader
}

function createRenderer() {
  const canvas = document.createElement("canvas")
  const gl = canvas.getContext("webgl", { antialias: true })
  if (!gl) return null

  const program = gl.createProgram()
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER))
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER))
  gl.linkProgram(program)
  gl.useProgram(program)
  gl.enable(gl.DEPTH_TEST)

  const position = gl.getAttribLocation(program, "position")
  const normal = gl.getAttribLocation(program, "normal")
  gl.enableVertexAttribArray(position)
  gl.enableVertexAttribArray(normal)
  const uniforms = {
    offset: gl.getUniformLocation(program, "offset"),
    view: gl.getUniformLocation(program, "view"),
    pose: gl.getUniformLocation(program, "pose"),
    frame: gl.getUniformLocation(program, "frame"),
    material: gl.getUniformLocation(program, "material"),
  }
  const meshes = new Map<ToolName, Mesh[]>()

  function getMeshes(tool: ToolName) {
    const known = meshes.get(tool)
    if (known) return known
    const built = TOOL_SHAPES[tool].parts.map((part: ToolPart) => {
      const vertices = buildPart(part)
      const buffer = gl!.createBuffer()
      gl!.bindBuffer(gl!.ARRAY_BUFFER, buffer)
      gl!.bufferData(gl!.ARRAY_BUFFER, vertices, gl!.STATIC_DRAW)
      return { part, buffer, vertexCount: vertices.length / FLOATS_PER_VERTEX }
    })
    meshes.set(tool, built)
    return built
  }

  function drawMesh(
    { part, buffer, vertexCount }: Mesh,
    view: ToolView,
    lean: number
  ) {
    const { x = 0, y = 0, z = 0, roll = 0, yaw = 0 } = part
    const { red, green, blue, shine } =
      MATERIALS[part.material === "accent" ? view.accent : part.material]
    const stride = FLOATS_PER_VERTEX * BYTES_PER_FLOAT
    const normalStart = NORMAL_OFFSET * BYTES_PER_FLOAT

    gl!.bindBuffer(gl!.ARRAY_BUFFER, buffer)
    gl!.vertexAttribPointer(
      position,
      NORMAL_OFFSET,
      gl!.FLOAT,
      false,
      stride,
      0
    )
    gl!.vertexAttribPointer(
      normal,
      NORMAL_OFFSET,
      gl!.FLOAT,
      false,
      stride,
      normalStart
    )
    gl!.uniform3f(uniforms.offset, x, y, z)
    gl!.uniform3f(
      uniforms.view,
      PITCH_DEGREES * RADIANS_PER_DEGREE,
      view.turn * RADIANS_PER_DEGREE,
      lean * RADIANS_PER_DEGREE
    )
    gl!.uniform2f(
      uniforms.pose,
      roll * RADIANS_PER_DEGREE,
      yaw * RADIANS_PER_DEGREE
    )
    gl!.uniform4f(uniforms.material, red, green, blue, shine)
    gl!.drawArrays(gl!.TRIANGLES, 0, vertexCount)
  }

  return function draw(target: HTMLCanvasElement, view: ToolView) {
    const { width, height } = target
    if (width === 0 || height === 0) return
    if (canvas.width < width) canvas.width = width
    if (canvas.height < height) canvas.height = height

    const { extent, lean = 0 }: ToolShape = TOOL_SHAPES[view.tool]
    const smallest = Math.min(width, height)
    gl.viewport(0, 0, width, height)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.uniform2f(
      uniforms.frame,
      (extent * width) / smallest,
      (extent * height) / smallest
    )
    for (const mesh of getMeshes(view.tool)) drawMesh(mesh, view, lean)

    const context = target.getContext("2d")
    context?.clearRect(0, 0, width, height)
    const top = canvas.height - height
    context?.drawImage(canvas, 0, top, width, height, 0, 0, width, height)
  }
}

// Browsers limit how many WebGL canvases a page can hold, so all tools share one.
let sharedRenderer: ReturnType<typeof createRenderer> | undefined

export function drawTool(target: HTMLCanvasElement, view: ToolView) {
  sharedRenderer ??= createRenderer()
  sharedRenderer?.(target, view)
}
