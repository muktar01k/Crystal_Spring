import { CRYSTAL_CLEAR_FRAGMENT_SHADER, VERTEX_SHADER } from './shaders'
import type { HeroVideoEnhancementPreset, HeroVideoPipelineMetrics } from '../heroVideo.types'

const QUAD_POSITIONS = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])
const QUAD_UVS = new Float32Array([0, 1, 1, 1, 0, 0, 1, 0])

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type)
  if (!shader) throw new Error('Failed to create WebGL shader')

  gl.shaderSource(shader, source)
  gl.compileShader(shader)

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader) ?? 'Unknown shader error'
    gl.deleteShader(shader)
    throw new Error(`Shader compile failed: ${log}`)
  }

  return shader
}

function createProgram(gl: WebGLRenderingContext): WebGLProgram {
  const program = gl.createProgram()
  if (!program) throw new Error('Failed to create WebGL program')

  const vertex = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER)
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, CRYSTAL_CLEAR_FRAGMENT_SHADER)

  gl.attachShader(program, vertex)
  gl.attachShader(program, fragment)
  gl.linkProgram(program)
  gl.deleteShader(vertex)
  gl.deleteShader(fragment)

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(program) ?? 'Unknown link error'
    gl.deleteProgram(program)
    throw new Error(`Program link failed: ${log}`)
  }

  return program
}

export class HeroVideoPipeline {
  private readonly gl: WebGLRenderingContext
  private readonly program: WebGLProgram
  private readonly texture: WebGLTexture
  private readonly uniforms: {
    texture: WebGLUniformLocation
    texelSize: WebGLUniformLocation
    clarity: WebGLUniformLocation
    smoothness: WebGLUniformLocation
    saturation: WebGLUniformLocation
    contrast: WebGLUniformLocation
    brightness: WebGLUniformLocation
  }

  private readonly canvas: HTMLCanvasElement
  private metrics: HeroVideoPipelineMetrics = { width: 0, height: 0, dpr: 1 }

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
      preserveDrawingBuffer: true,
    })

    if (!gl) throw new Error('WebGL is not available')

    this.gl = gl
    this.program = createProgram(gl)

    const texture = gl.createTexture()
    if (!texture) throw new Error('Failed to create WebGL texture')
    this.texture = texture

    const loc = (name: string) => {
      const uniform = gl.getUniformLocation(this.program, name)
      if (!uniform) throw new Error(`Missing uniform: ${name}`)
      return uniform
    }

    this.uniforms = {
      texture: loc('uTexture'),
      texelSize: loc('uTexelSize'),
      clarity: loc('uClarity'),
      smoothness: loc('uSmoothness'),
      saturation: loc('uSaturation'),
      contrast: loc('uContrast'),
      brightness: loc('uBrightness'),
    }

    this.initGeometry()
    this.initTexture()
  }

  private initGeometry(): void {
    const { gl, program } = this

    const position = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, position)
    gl.bufferData(gl.ARRAY_BUFFER, QUAD_POSITIONS, gl.STATIC_DRAW)

    const posLoc = gl.getAttribLocation(program, 'aPosition')
    gl.enableVertexAttribArray(posLoc)
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

    const uvBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, uvBuffer)
    gl.bufferData(gl.ARRAY_BUFFER, QUAD_UVS, gl.STATIC_DRAW)

    const uvLoc = gl.getAttribLocation(program, 'aUv')
    gl.enableVertexAttribArray(uvLoc)
    gl.vertexAttribPointer(uvLoc, 2, gl.FLOAT, false, 0, 0)
  }

  private initTexture(): void {
    const { gl, texture } = this
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  }

  resize(video: HTMLVideoElement): HeroVideoPipelineMetrics {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const width = Math.max(1, Math.floor(video.videoWidth * dpr))
    const height = Math.max(1, Math.floor(video.videoHeight * dpr))

    if (this.metrics.width !== width || this.metrics.height !== height || this.metrics.dpr !== dpr) {
      this.canvas.width = width
      this.canvas.height = height
      this.metrics = { width, height, dpr }
      this.gl.viewport(0, 0, width, height)
    }

    return this.metrics
  }

  render(video: HTMLVideoElement, preset: HeroVideoEnhancementPreset): void {
    const { gl, program, texture, uniforms } = this

    if (video.videoWidth === 0 || video.videoHeight === 0) return

    this.resize(video)

    gl.useProgram(program)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video)

    gl.uniform1i(uniforms.texture, 0)
    gl.uniform2f(uniforms.texelSize, 1 / video.videoWidth, 1 / video.videoHeight)
    gl.uniform1f(uniforms.clarity, preset.clarity)
    gl.uniform1f(uniforms.smoothness, preset.smoothness)
    gl.uniform1f(uniforms.saturation, preset.saturation)
    gl.uniform1f(uniforms.contrast, preset.contrast)
    gl.uniform1f(uniforms.brightness, preset.brightness)

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }

  destroy(): void {
    const { gl, program, texture } = this
    gl.deleteTexture(texture)
    gl.deleteProgram(program)
  }
}

export function createHeroVideoPipeline(
  canvas: HTMLCanvasElement,
): HeroVideoPipeline | null {
  try {
    return new HeroVideoPipeline(canvas)
  } catch {
    return null
  }
}
