uniform float time;
uniform int render;
uniform vec2 resolution;
uniform vec3 dotColor;
uniform vec3 bgColor;
uniform sampler2D mouseTrail;
uniform float rotation;
uniform float gridSize;

vec2 rotate(vec2 uv, float angle) {
    float s = sin(angle);
    float c = cos(angle);
    mat2 rotationMatrix = mat2(c, -s, s, c);
    return rotationMatrix * (uv - 0.5) + 0.5;
}

vec2 coverUv(vec2 uv) {
    vec2 s = resolution.xy / max(resolution.x, resolution.y);
    vec2 newUv = (uv - 0.5) * s + 0.5;
    return clamp(newUv, 0.0, 1.0);
}

float sdfCircle(vec2 p, float r) {
    return length(p - 0.5) - r;
}

void main() {
    vec2 screenUv = gl_FragCoord.xy / resolution;
    vec2 uv = coverUv(screenUv);

    vec2 rotatedUv = rotate(uv, rotation);

    // Create a grid
    vec2 gridUv = fract(rotatedUv * gridSize);
    vec2 gridUvCenterInScreenCoords = rotate((floor(rotatedUv * gridSize) + 0.5) / gridSize, -rotation);

    // Calculate distance from the center of each cell
    float baseDot = sdfCircle(gridUv, 0.25);

    // Screen mask
    float screenMask = smoothstep(0.0, 1.0, 1.0 - uv.y); // 0 at the top, 1 at the bottom
    vec2 centerDisplace = vec2(0.7, 1.1);
    float circleMaskCenter = length(uv - centerDisplace);
    float circleMaskFromCenter = smoothstep(0.5, 1.0, circleMaskCenter);

    float combinedMask = screenMask * circleMaskFromCenter;
    float circleAnimatedMask = sin(time * 2.0 + circleMaskCenter * 10.0);

    // Mouse trail effect
    float mouseInfluence = texture2D(mouseTrail, gridUvCenterInScreenCoords).r;
    float scaleInfluence = max(mouseInfluence * 0.5, circleAnimatedMask * 0.3);

    // Create dots with animated scale, influenced by mouse
    float dotSize = min(pow(circleMaskCenter, 2.0) * 0.3, 0.3);

    float sdfDot = sdfCircle(gridUv, dotSize * (1.0 + scaleInfluence * 0.5));

    float smoothDot = smoothstep(0.05, 0.0, sdfDot);

    float dotOpacity = 0.05; /* Global dot opacity */
    float opacityInfluence = max(mouseInfluence * 15.0, circleAnimatedMask * 0.5);

    // Mix background color with dot color, using animated opacity to increase visibility
    vec3 composition = mix(bgColor, dotColor, smoothDot * combinedMask * dotOpacity * (1.0 + opacityInfluence));

    gl_FragColor = vec4(composition, 1.0);

    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}
