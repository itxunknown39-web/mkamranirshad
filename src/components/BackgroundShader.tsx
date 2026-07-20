"use client";

import React, { useEffect, useRef } from "react";

export default function BackgroundShader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const RESOLUTION_SCALE = 0.25; // Render at 25% resolution to save 93.75% of GPU pixel fill-rate calculations

    function syncSize() {
      const w = Math.floor(window.innerWidth * RESOLUTION_SCALE);
      const h = Math.floor(window.innerHeight * RESOLUTION_SCALE);
      if (canvas && (canvas.width !== w || canvas.height !== h)) {
        canvas.width = w;
        canvas.height = h;
      }
    }

    window.addEventListener("resize", syncSize);
    syncSize();

    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl") as WebGLRenderingContext | null;

    if (!gl) return;

    const vs = `
      attribute vec2 a_position;
      varying vec2 v_texCoord;
      void main() {
        v_texCoord = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fs = `
      precision highp float;
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;
      varying vec2 v_texCoord;

      // Simplex 2D noise
      vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }

      float snoise(vec2 v){
        const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                 -0.577350269189626, 0.024390243902439);
        vec2 i  = floor(v + dot(v, C.yy) );
        vec2 x0 = v -   i + dot(i, C.xx);
        vec2 i1;
        i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
        vec4 x12 = x0.xyxy + C.xxzz;
        x12.xy -= i1;
        i = mod(i, 289.0);
        vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
        + i.x + vec3(0.0, i1.x, 1.0 ));
        vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
          dot(x12.zw,x12.zw)), 0.0);
        m = m*m ;
        m = m*m ;
        vec3 x = 2.0 * fract(p * C.www) - 1.0;
        vec3 h = abs(x) - 0.5;
        vec3 ox = floor(x + 0.5);
        vec3 a0 = x - ox;
        m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
        vec3 g;
        g.x  = a0.x  * x0.x  + h.x  * x0.y;
        g.yz = a0.yz * x12.xz + h.yz * x12.yw;
        return 130.0 * dot(m, g);
      }

      void main() {
        vec2 uv = v_texCoord;
        vec2 mouse = u_mouse / u_resolution;
        
        // Background charcoal base color
        vec3 color1 = vec3(0.067, 0.078, 0.082); // #111415
        // Cyan accent
        vec3 color2 = vec3(0.145, 0.812, 0.855);   // #25cfda
        
        float noise = snoise(uv * 2.0 + u_time * 0.1);
        noise += 0.5 * snoise(uv * 4.0 - u_time * 0.05);
        
        float distToMouse = length(uv - mouse);
        float glow = smoothstep(0.5, 0.0, distToMouse);
        
        vec3 finalColor = mix(color1, color1 * 1.2, noise);
        finalColor = mix(finalColor, color2, noise * 0.15 * glow);
        
        // Ambient cyan pulse
        float pulse = 0.5 + 0.5 * sin(u_time * 0.5);
        finalColor = mix(finalColor, color2, noise * 0.05 * pulse);

        gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    function compileShader(type: number, src: string): WebGLShader | null {
      const activeGl = gl;
      if (!activeGl) return null;
      const s = activeGl.createShader(type);
      if (!s) return null;
      activeGl.shaderSource(s, src);
      activeGl.compileShader(s);
      if (!activeGl.getShaderParameter(s, activeGl.COMPILE_STATUS)) {
        console.error(activeGl.getShaderInfoLog(s));
        return null;
      }
      return s;
    }

    const vertexShader = compileShader(gl.VERTEX_SHADER, vs);
    const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fs);
    if (!vertexShader || !fragmentShader) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vertexShader);
    gl.attachShader(prog, fragmentShader);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const pos = gl.getAttribLocation(prog, "a_position");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_resolution");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");

    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = window.innerHeight - event.clientY; // Invert Y for WebGL coords
    };

    window.addEventListener("mousemove", handleMouseMove);

    let animationFrameId: number;
    function render(t: number) {
      const activeGl = gl;
      if (!canvas || !activeGl) return;
      activeGl.viewport(0, 0, canvas.width, canvas.height);
      if (uTime) activeGl.uniform1f(uTime, t * 0.001);
      if (uRes) activeGl.uniform2f(uRes, canvas.width, canvas.height);
      if (uMouse) activeGl.uniform2f(uMouse, mouse.x * RESOLUTION_SCALE, mouse.y * RESOLUTION_SCALE);
      activeGl.drawArrays(activeGl.TRIANGLE_STRIP, 0, 4);
      animationFrameId = requestAnimationFrame(render);
    }

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", syncSize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full z-0 opacity-30 pointer-events-none mix-blend-screen">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
