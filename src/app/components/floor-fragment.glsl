uniform vec2 uResolution;
uniform vec2 uScale;
uniform vec3 color1;
uniform vec3 color2;
uniform float uTime;
varying vec2 vUv;

void main() {
    vec2 position = vUv * uResolution.xy / uScale;
    position.y -= uTime * 0.5;
    float checker = mod(floor(position.x) + floor(position.y), 2.0);
    vec3 color = mix(color1, color2, checker);
    gl_FragColor = vec4(color, 1.0);
}
