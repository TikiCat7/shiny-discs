varying vec2 vUv;

void main() {
    // pass UV to fragment shader
    vUv = uv;
    // standard vertex mapping
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
