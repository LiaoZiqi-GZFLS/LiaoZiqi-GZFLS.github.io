'use client';
import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import type { LocaleProps } from '@/config/profile';

// Analytical 180-degree domain wall. The shader and fallback use the same profile.
const vertex = `#version 300 es
void main(){
  vec2 p = vec2(gl_VertexID==1?3.:-1., gl_VertexID==2?3.:-1.);
  gl_Position=vec4(p,0,1);
}`;
const frag = `#version 300 es
precision highp float;
uniform float phase,spread;
uniform vec2 size;
out vec4 color;
void main(){
  vec2 uv=gl_FragCoord.xy/size;
  float y=1.-uv.y;
  float d=(uv.x-.5-.19*sin(phase)-.062*sin(6.*y+phase))/spread;
  float mz=tanh(d);
  float wall=1./cosh(d);
  vec3 base=mix(vec3(.23,.077,.42),vec3(.012,.225,.32),.5+.5*mz);
  vec3 glow=vec3(.018,.62,.56)*wall+.04*sin(11.*d)*wall;
  color=vec4(base+glow,1.);
}`;
function renderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', {
    antialias: false,
    alpha: false,
    preserveDrawingBuffer: true,
  });
  if (!gl) return;
  const p = gl.createProgram();
  if (!p) return;
  for (const [kind, src] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, frag],
  ] as const) {
    const shader = gl.createShader(kind);
    if (!shader) {
      gl.deleteProgram(p);
      return;
    }
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    gl.attachShader(p, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    gl.deleteProgram(p);
    return;
  }
  gl.useProgram(p);
  const time = gl.getUniformLocation(p, 'phase'),
    width = gl.getUniformLocation(p, 'spread');
  gl.uniform2f(gl.getUniformLocation(p, 'size'), canvas.width, canvas.height);
  return {
    draw(t: number, s: number) {
      gl.uniform1f(time, t);
      gl.uniform1f(width, s);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.deleteProgram(p);
    },
  };
}
function spins(
  ctx: CanvasRenderingContext2D,
  t: number,
  s: number,
  fallback: boolean,
) {
  const { width: w, height: h } = ctx.canvas;
  ctx.clearRect(0, 0, w, h);
  const wall = (y: number) =>
    0.5 + 0.19 * Math.sin(t) + 0.062 * Math.sin(6 * y + t);
  if (fallback) {
    for (let y = 0; y < h; y += 3) {
      const x = wall(y / h) * w;
      const g = ctx.createLinearGradient(x - s * w * 2, 0, x + s * w * 2, 0);
      g.addColorStop(0, '#3c166b');
      g.addColorStop(0.5, '#17bcbe');
      g.addColorStop(1, '#043954');
      ctx.fillStyle = g;
      ctx.fillRect(0, y, w, 3);
    }
  }
  ctx.strokeStyle = '#ebfbff';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  for (let j = 0; j < 10; j++)
    for (let i = 0; i < 27; i++) {
      const x = (i + 0.5) / 27,
        y = (j + 0.5) / 10;
      const d = (x - wall(y)) / s,
        mx = 1 / Math.cosh(d),
        mz = Math.tanh(d);
      ctx.save();
      ctx.translate(x * w, y * h);
      ctx.rotate(Math.atan2(-mz, mx));
      ctx.globalAlpha = 0.57 + mx * 0.41;
      ctx.beginPath();
      ctx.moveTo(-11, 0);
      ctx.lineTo(11, 0);
      ctx.lineTo(5, 5);
      ctx.moveTo(11, 0);
      ctx.lineTo(5, -5);
      ctx.stroke();
      ctx.restore();
    }
}
function ribbons(ctx: CanvasRenderingContext2D, t: number, k: number) {
  const { width: w, height: h } = ctx.canvas;
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#060c20';
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#0f8fbc');
  g.addColorStop(0.47, '#12786f');
  g.addColorStop(0.78, '#6032c4');
  g.addColorStop(1, '#b83b70');
  ctx.strokeStyle = g;
  for (let j = 0; j < 80; j++) {
    const a = j / 79;
    ctx.beginPath();
    ctx.lineWidth = j % 10 === 0 ? 2.2 : 1;
    ctx.globalAlpha = j % 10 === 0 ? 0.86 : 0.28;
    for (let i = 0; i <= 320; i++) {
      const u = i / 320,
        x = u * w,
        env = 0.35 + 0.65 * Math.sin(Math.PI * u);
      const y =
        h *
        (0.5 +
          env *
            (0.22 * Math.sin(6 * u + t + 2 * a) +
              0.105 * Math.sin(k * u - t * 1.4 + 5 * a) +
              0.14 * (a - 0.5) * Math.cos(u * 10 + t)));
      if (!i) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  for (let i = 0; i < 250; i++) {
    ctx.globalAlpha = 0.3 + 0.28 * Math.cos(t + i);
    ctx.fillStyle = '#bcdfff';
    ctx.fillRect(
      (i * 233.3 + t * ((i % 13) + 3)) % w,
      (i * i * 33.7) % h,
      2,
      2,
    );
  }
  ctx.globalAlpha = 1;
}
export function Field({ en, art = false }: LocaleProps & { art?: boolean }) {
  const layer = useRef<HTMLCanvasElement>(null),
    top = useRef<HTMLCanvasElement>(null);
  const [gpu, setGpu] = useState(false),
    [running, run] = useState(false);
  const [value, set] = useState(art ? 14 : 9);
  const setting = useRef(value);
  useEffect(() => {
    setting.current = value;
    paint.current?.(motion.current);
  }, [value]);
  const [phase, seek] = useState(0);
  const paint = useRef<(t: number) => void>();
  const motion = useRef(0);
  useEffect(() => {
    const canvas = top.current!,
      ctx = canvas.getContext('2d');
    if (!ctx) return;
    const bg = layer.current;
    let shader = bg ? renderer(bg) : undefined;
    const draw = (t: number) => {
      const value = setting.current;
      if (art) ribbons(ctx, t, value);
      else {
        shader?.draw(t, value / 100);
        spins(ctx, t, value / 100, !shader);
      }
    };
    const lose = (e: Event) => {
      e.preventDefault();
      shader = undefined;
      setGpu(false);
      draw(motion.current);
    };
    const restore = () => {
      if (bg) {
        shader = renderer(bg);
        setGpu(!!shader);
        draw(motion.current);
      }
    };
    bg?.addEventListener('webglcontextlost', lose);
    bg?.addEventListener('webglcontextrestored', restore);
    setGpu(!!shader);
    paint.current = draw;
    draw(motion.current);
    return () => {
      shader?.dispose();
      bg?.removeEventListener('webglcontextlost', lose);
      bg?.removeEventListener('webglcontextrestored', restore);
    };
  }, [art]);
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => run(!media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (!running) return;
    let last = 0,
      frame = 0;
    function render(now: number) {
      if (now - last >= 33) {
        motion.current =
          (motion.current + Math.min(80, now - last) * 0.0006) % (Math.PI * 10);
        paint.current?.(motion.current);
        last = now;
      }
      frame = requestAnimationFrame(render);
    }
    frame = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frame);
  }, [running]);
  function scrub(n: number) {
    run(false);
    seek(n);
    motion.current = (n * Math.PI) / 180;
    paint.current?.(motion.current);
  }
  return (
    <>
      <div className="labTools">
        <div className="transport">
          <button
            onClick={() => {
              if (running) seek(Math.round((motion.current * 180) / Math.PI));
              run(!running);
            }}
          >
            {running ? <Pause /> : <Play />}
            {running ? (en ? 'Pause' : '暂停') : en ? 'Play' : '播放'}
          </button>
          <button
            aria-label={en ? 'Reset' : '重置'}
            onClick={() => {
              set(art ? 14 : 9);
              scrub(0);
            }}
          >
            <RotateCcw />
          </button>
        </div>
        <span>
          {gpu ? 'WebGL 2 + Canvas' : 'Canvas 2D'} ·{' '}
          {art ? '80 LINES' : '27 × 10'}
        </span>
      </div>
      <div
        className="scope field"
        role="img"
        aria-label={
          art
            ? en
              ? 'Luminous waves'
              : '发光波形'
            : en
              ? 'Domain wall and magnetization vectors'
              : '畴壁和磁化矢量'
        }
      >
        {!art && <canvas ref={layer} width="1080" height="400" />}
        <canvas ref={top} width="1080" height="400" />
      </div>
      <div className="labTools">
        <label>
          {art ? (en ? 'Frequency' : '频率') : en ? 'Wall width' : '畴壁宽度'} ·{' '}
          {value}
          {art ? '' : '%'}
          <input
            type="range"
            min={art ? 4 : 3}
            max={art ? 32 : 20}
            value={value}
            onChange={(e) => set(+e.target.value)}
          />
        </label>
        {running ? (
          <span>{en ? 'Pause to scrub' : '暂停后可调整相位'}</span>
        ) : (
          <label>
            {en ? 'Phase' : '相位'} · {phase}°
            <input
              type="range"
              min="0"
              max="1800"
              value={phase}
              onChange={(e) => scrub(+e.target.value)}
            />
          </label>
        )}
      </div>
      <p className="caption">
        {art
          ? en
            ? 'Eighty curves share a clock. Vary the spatial frequency to see interference bands form. This is an original procedural sketch, rendered locally.'
            : '80 条曲线共享时间变量。调整空间频率，观察不同相位叠出的亮带。这段原创图形在本地实时绘制。'
          : en
            ? 'Analytic 180° wall. Arrows show (m_x, m_z) = (sech d, tanh d). Purple and blue indicate opposite domains. A prescribed curve moves the wall center without a numerical solve.'
            : '180° 畴壁解析示意。箭头表示 (m_x, m_z) = (sech d, tanh d)，紫色和蓝色代表方向相反的磁畴。畴壁位置按预设曲线移动，不代表数值求解结果。'}
      </p>
    </>
  );
}
