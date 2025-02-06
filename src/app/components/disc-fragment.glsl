// Fragment shader for CD-ROM effect
precision highp float;

uniform vec2 uResolution;
uniform float uTime;
uniform sampler2D uTexture; // Optional: Base texture/artwork
uniform vec2 uMousePosition; // Optional: Mouse position for interactive highlights

varying vec2 vUv;

const float PI = 3.14159265359;

// Function to convert RGB to spectral color (rainbow effect)
vec3 spectrumColor(float t) {
    vec3 color = vec3(0.0);
    t = fract(t); // Normalize to 0-1

    // Rainbow color spectrum approximation
    color.r = smoothstep(0.0, 0.4, t) - smoothstep(0.5, 0.9, t);
    color.g = smoothstep(0.2, 0.6, t) - smoothstep(0.7, 1.0, t);
    color.b = smoothstep(0.6, 0.8, t) - smoothstep(0.9, 1.0, t);

    return color;
}

// Generate concentric rings pattern
float rings(vec2 uv, float frequency) {
    vec2 center = uv - 0.5;
    float dist = length(center);
    return sin(dist * frequency);
}

// Noise function for surface imperfections
float noise(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

void main() {

    // Center the coordinates
    vec2 uv = vUv;
    vec2 center = uv - 0.5;
    float dist = length(center);

    // Calculate angle for rotation
    float angle = atan(center.y, center.x);

    // Create base circular tracks
    float tracks = rings(uv, 400.0);

    // Add subtle radial movement
    float timeOffset = uTime * 0.1;
    float radialOffset = angle / (2.0 * PI) + timeOffset;

    // Generate iridescent effect
    vec3 rainbow = spectrumColor(dist * 8.0 + radialOffset);

    // Add micro-texture for data tracks
    float microPattern = rings(uv, 800.0) * 0.5 + 0.5;

    // Create subtle surface variations
    float surfaceNoise = noise(uv * 100.0) * 0.05;

    // Combine base color with iridescent effect
    vec3 baseColor = vec3(1);
    vec3 color = mix(baseColor, rainbow, 0.3);

    // Add highlight based on viewing angle
    float fresnel = pow(1.0 - dist, 2.0);
    color += vec3(fresnel) * 0.3;

    // Add surface imperfections and micro-texture
    color *= (0.95 + surfaceNoise);
    color *= (0.9 + microPattern * 0.1);

    // Optional: Add specular highlight based on mouse position
    vec2 mouseOffset = (uMousePosition / uResolution) - uv;
    float mouseHighlight = 1.0 - length(mouseOffset) * 2.0;
    mouseHighlight = max(0.0, mouseHighlight);
    color += vec3(mouseHighlight * 0.3);

    // Edge darkening
    float edge = smoothstep(0.48, 0.5, dist);
    color *= 1.0 - edge;

    // Optional: Mix with base texture if provided
    vec3 textureColor = texture2D(uTexture, vUv).rgb;
    color = mix(color, textureColor, 0.8);
    vec4 texColor = texture2D(uTexture, vUv);

    gl_FragColor = vec4(color, texColor.a);
}
