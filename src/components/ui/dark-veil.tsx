"use client";

import { useEffect, useRef } from "react";

interface DarkVeilProps {
  speed?: number;
  noiseIntensity?: number;
  warpAmount?: number;
  resolutionScale?: number;
}

const VERT = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;
uniform vec2  u_res;
uniform float u_time;
uniform float u_speed;
uniform float u_noise;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),
             mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  uv.y = 1.0 - uv.y;
  float t = u_time * u_speed * 0.12;

  /* ── Glow 1: large diagonal beam sweeping across */
  vec2 c1 = vec2(0.25 + 0.55*sin(t*0.5), 0.35 + 0.45*cos(t*0.4));
  float a1 = 0.8;
  vec2 ax1 = vec2(cos(a1), -sin(a1));
  vec2 ay1 = vec2(sin(a1),  cos(a1));
  vec2 d1  = uv - c1;
  float lx1 = dot(d1, ax1);
  float ly1 = dot(d1, ay1);
  float g1  = exp(-(lx1*lx1*0.7 + ly1*ly1*3.8)) * 1.3;

  /* ── Glow 2: second beam crossing */
  vec2 c2 = vec2(0.75 + 0.4*cos(t*0.55+1.2), 0.65 + 0.38*sin(t*0.45+0.9));
  float a2 = -0.6;
  vec2 ax2 = vec2(cos(a2), -sin(a2));
  vec2 ay2 = vec2(sin(a2),  cos(a2));
  vec2 d2  = uv - c2;
  float lx2 = dot(d2, ax2);
  float ly2 = dot(d2, ay2);
  float g2  = exp(-(lx2*lx2*0.9 + ly2*ly2*4.2)) * 1.0;

  /* ── Accent pulse in centre */
  vec2 c3 = vec2(0.5 + 0.12*sin(t*0.9+2.0), 0.5 + 0.08*cos(t*1.1));
  float g3 = exp(-dot(uv-c3, uv-c3)*14.0) * 0.55;

  /* ── Noise veil texture */
  float n = noise(uv*5.0 + t*0.25)*0.15 + noise(uv*11.0 + t*0.4)*0.06;

  float total = clamp(g1 + g2 + g3 + n*0.3, 0.0, 1.0);

  /* ── Colour ramp: black → dark crimson → brand crimson → vivid red */
  vec3 c_black  = vec3(0.00, 0.000, 0.000);
  vec3 c_dark   = vec3(0.10, 0.000, 0.000);
  vec3 c_mid    = vec3(0.31, 0.000, 0.004);
  vec3 c_bright = vec3(0.75, 0.000, 0.063);

  vec3 col;
  if      (total < 0.25) col = mix(c_black, c_dark,   total/0.25);
  else if (total < 0.55) col = mix(c_dark,  c_mid,   (total-0.25)/0.30);
  else                   col = mix(c_mid,   c_bright, (total-0.55)/0.45);

  /* Optional grain */
  float grain = (hash(uv + fract(u_time*0.07)) - 0.5) * u_noise * 0.06;
  col = clamp(col + grain, 0.0, 1.0);

  gl_FragColor = vec4(col, 1.0);
}
`;

function mkShader(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
    console.error("Shader error:", gl.getShaderInfoLog(s));
  return s;
}

export function DarkVeil({
  speed = 1.7,
  noiseIntensity = 0,
  warpAmount = 0,
  resolutionScale = 1,
}: DarkVeilProps) {
  const wrapRef  = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap   = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const gl = canvas.getContext("webgl");
    if (!gl) { console.warn("WebGL unavailable"); return; }

    /* ── Build program ── */
    const prog = gl.createProgram()!;
    gl.attachShader(prog, mkShader(gl, gl.VERTEX_SHADER,   VERT));
    gl.attachShader(prog, mkShader(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error("Link error:", gl.getProgramInfoLog(prog)); return;
    }
    gl.useProgram(prog);

    /* ── Quad ── */
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER,
      new Float32Array([-1,-1, 1,-1, -1,1,  1,-1, 1,1, -1,1]),
      gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(prog, "a_position");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    /* ── Uniforms ── */
    const uRes   = gl.getUniformLocation(prog, "u_res");
    const uTime  = gl.getUniformLocation(prog, "u_time");
    const uSpeed = gl.getUniformLocation(prog, "u_speed");
    const uNoise = gl.getUniformLocation(prog, "u_noise");

    gl.uniform1f(uSpeed, speed);
    gl.uniform1f(uNoise, noiseIntensity);

    /* ── Sizing — read from the wrapper div, not the canvas ── */
    const sync = () => {
      const r = wrap.getBoundingClientRect();
      const w = Math.max(2, Math.floor(r.width  * resolutionScale));
      const h = Math.max(2, Math.floor(r.height * resolutionScale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width  = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
        gl.uniform2f(uRes, w, h);
      }
    };

    sync();
    // Also sync after first paint in case layout hadn't settled
    const raf0 = requestAnimationFrame(sync);

    const ro = new ResizeObserver(sync);
    ro.observe(wrap);

    /* ── Render loop ── */
    let animId: number;
    const t0 = performance.now();
    const render = () => {
      gl.uniform1f(uTime, (performance.now() - t0) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      animId = requestAnimationFrame(render);
    };
    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf0);
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, [speed, noiseIntensity, warpAmount, resolutionScale]);

  return (
    <div
      ref={wrapRef}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        style={{ display: "block", width: "100%", height: "100%" }}
      />
    </div>
  );
}
