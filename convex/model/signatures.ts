import { MS_PER_SECOND, SIGNATURE_TOLERANCE_SECONDS } from "../constants"

export const TIMESTAMP_HEADER = "x-lendloop-timestamp"
export const SIGNATURE_HEADER = "x-lendloop-signature"

const HEX_RADIX = 16
const HEX_BYTE_LENGTH = 2
const HEX_SIGNATURE_PATTERN = /^[0-9a-f]{64}$/
const ALGORITHM = { name: "HMAC", hash: "SHA-256" }

type SignedMessage = { timestamp: number; path: string; body: string }

const encoder = new TextEncoder()

function encodeMessage({ timestamp, path, body }: SignedMessage) {
  return encoder.encode(`${timestamp}.${path}.${body}`)
}

function importKey(secret: string, usage: "sign" | "verify") {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    ALGORITHM,
    false,
    [usage]
  )
}

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer), (byte) =>
    byte.toString(HEX_RADIX).padStart(HEX_BYTE_LENGTH, "0")
  ).join("")
}

function fromHex(hex: string): Uint8Array<ArrayBuffer> {
  const bytes = new Uint8Array(hex.length / HEX_BYTE_LENGTH)
  return bytes.map((_, index) => {
    const start = index * HEX_BYTE_LENGTH
    return Number.parseInt(hex.slice(start, start + HEX_BYTE_LENGTH), HEX_RADIX)
  })
}

export function toUnixSeconds(milliseconds: number): number {
  return Math.floor(milliseconds / MS_PER_SECOND)
}

export async function signMessage(
  secret: string,
  message: SignedMessage
): Promise<string> {
  const key = await importKey(secret, "sign")
  return toHex(
    await crypto.subtle.sign(ALGORITHM.name, key, encodeMessage(message))
  )
}

export async function readSignedBody(
  request: Request,
  secret: string,
  nowInSeconds: number
): Promise<string | null> {
  const timestamp = Number(request.headers.get(TIMESTAMP_HEADER) ?? Number.NaN)
  const signature = request.headers.get(SIGNATURE_HEADER) ?? ""
  const age = Math.abs(nowInSeconds - timestamp)

  if (!Number.isInteger(timestamp) || age > SIGNATURE_TOLERANCE_SECONDS) {
    return null
  }
  if (!HEX_SIGNATURE_PATTERN.test(signature)) return null

  const body = await request.text()
  const path = new URL(request.url).pathname
  const key = await importKey(secret, "verify")
  const isValid = await crypto.subtle.verify(
    ALGORITHM.name,
    key,
    fromHex(signature),
    encodeMessage({ timestamp, path, body })
  )
  return isValid ? body : null
}
