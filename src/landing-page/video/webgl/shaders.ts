export const VERTEX_SHADER = /* glsl */ `
  attribute vec2 aPosition;
  attribute vec2 aUv;
  varying vec2 vUv;

  void main() {
    vUv = aUv;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`

export const CRYSTAL_CLEAR_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform sampler2D uTexture;
  uniform vec2 uTexelSize;
  uniform float uClarity;
  uniform float uSmoothness;
  uniform float uSaturation;
  uniform float uContrast;
  uniform float uBrightness;

  varying vec2 vUv;

  vec3 toLinear(vec3 c) {
    return pow(c, vec3(2.2));
  }

  vec3 toSrgb(vec3 c) {
    return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
  }

  vec3 adjustSaturation(vec3 color, float sat) {
    float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
    return mix(vec3(luma), color, sat);
  }

  vec3 sampleBlurred(vec2 uv) {
    vec3 acc = vec3(0.0);
    float weightSum = 0.0;

    for (int x = -2; x <= 2; x++) {
      for (int y = -2; y <= 2; y++) {
        vec2 offset = vec2(float(x), float(y)) * uTexelSize;
        float dist = length(vec2(float(x), float(y)));
        float w = exp(-dist * dist * 0.5);
        acc += texture2D(uTexture, uv + offset).rgb * w;
        weightSum += w;
      }
    }

    return acc / weightSum;
  }

  void main() {
    vec3 original = texture2D(uTexture, vUv).rgb;
    vec3 blurred = sampleBlurred(vUv);

    vec3 smoothed = mix(original, blurred, uSmoothness * 0.55);
    vec3 sharpened = smoothed + (original - blurred) * uClarity;

    vec3 linear = toLinear(sharpened);
    linear = adjustSaturation(linear, uSaturation);
    linear = (linear - 0.5) * uContrast + 0.5;
    linear *= uBrightness;

    gl_FragColor = vec4(toSrgb(linear), 1.0);
  }
`
