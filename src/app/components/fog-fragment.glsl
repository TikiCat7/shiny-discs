uniform vec2 uCenter;
uniform float uRadius;
uniform float uFogSize;
varying vec2 vUv;

void main() {
    float dist = distance(vUv, uCenter);
    float alpha = smoothstep(uRadius - uFogSize, uRadius + uFogSize, dist);
    gl_FragColor = vec4(0.0, 0.0, 0.0, alpha);
}
