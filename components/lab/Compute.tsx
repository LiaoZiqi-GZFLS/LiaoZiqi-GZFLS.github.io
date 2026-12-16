'use client';
import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  RotateCcw,
} from 'lucide-react';
import type { LocaleProps } from '@/config/profile';

// Dispatch one instruction per cycle. Completed results can be used on the next cycle.
const ops = [
  ['LOAD r1', -1, 4],
  ['ADD r2,r1', 0, 1],
  ['MUL r3', -1, 2],
  ['XOR r4,r3', 2, 1],
  ['ADD r5,r2', 1, 1],
  ['OR r6,r4', 3, 1],
] as const;
function schedule(ooo: boolean, latency: number) {
  const start: number[] = [],
    end: number[] = [],
    retire: number[] = [];
  const space = new Set<number>();
  for (let i = 0; i < ops.length; i++) {
    const [, src, length] = ops[i];
    let slot = Math.max(
      i + 1,
      src < 0 ? 0 : end[src],
      ooo ? 0 : (start[i - 1] || 0) + 1,
    );
    while (space.has(slot)) slot++;
    space.add(slot);
    start.push(slot);
    end.push(slot + (i === 0 ? latency : length));
    retire.push(Math.max(end[i], (retire[i - 1] || 0) + 1));
  }
  return { start, end, retire, cycles: retire[retire.length - 1] };
}
export function Pipeline({ en }: LocaleProps) {
  const [ooo, setOoo] = useState(true),
    [lat, setLat] = useState(4),
    [step, setStep] = useState(3),
    [playing, play] = useState(false);
  const { start, end, retire, cycles } = schedule(ooo, lat);
  const tick = Math.min(step, cycles);
  useEffect(() => {
    if (!playing) return;
    if (step >= cycles) {
      play(false);
      return;
    }
    const id = setTimeout(() => setStep(step + 1), 590);
    return () => clearTimeout(id);
  }, [playing, step, cycles]);
  const names = en
    ? ['Wait', 'Execute', 'Ready', 'Commit']
    : ['等待', '执行', '就绪', '提交'];
  function stateAt(i: number, c: number) {
    if (c < i + 1 || c > retire[i]) return -1;
    if (c === retire[i]) return 3;
    if (c >= end[i]) return 2;
    return c >= start[i] ? 1 : 0;
  }
  const issuing = start.indexOf(tick),
    committing = retire.indexOf(tick);
  const issue =
    issuing < 0
      ? en
        ? 'No issue'
        : '本周期无发射'
      : (en ? 'Issue ' : '发射 ') + ops[issuing][0];
  const commit =
    committing < 0
      ? en
        ? 'No commit'
        : '暂无提交'
      : (en ? 'Commit ' : '提交 ') + ops[committing][0];
  const select = (n: number) => {
    play(false);
    setStep(n);
  };
  return (
    <>
      <div className="labTools">
        <div className="choices">
          {[false, true].map((mode, i) => (
            <button
              key={i}
              aria-pressed={ooo === mode}
              onClick={() => {
                setOoo(mode);
                select(Math.min(tick, schedule(mode, lat).cycles));
              }}
            >
              {
                (en ? ['In order', 'Out of order'] : ['顺序发射', '乱序发射'])[
                  i
                ]
              }
            </button>
          ))}
        </div>
        <label>
          LOAD · {lat} {en ? 'cycles' : '周期'}
          <input
            type="range"
            min="2"
            max="7"
            value={lat}
            onChange={(e) => {
              setLat(+e.target.value);
              select(3);
            }}
          />
        </label>
      </div>
      <div className="scope trace">
        <div className="readout">
          <span>
            CYCLE {tick} / {cycles}
          </span>
          <span>
            {en ? 'Retired' : '已提交'} {retire.filter((x) => x <= tick).length}{' '}
            / 6
          </span>
        </div>
        {ops.map(([op], i) => (
          <div className="traceRow" key={op}>
            <code>{op}</code>
            <div className="cells" aria-hidden="true">
              {Array.from({ length: cycles }, (_, j) => {
                const c = j + 1;
                const n = stateAt(i, c);
                return (
                  <span
                    key={c}
                    className={
                      (n < 0 ? 'idle' : 'state' + n) +
                      (tick === c ? ' cursor' : tick < c ? ' future' : '')
                    }
                    title={c + ' ' + (names[n] || '')}
                  >
                    {n >= 0 ? ['·', 'E', 'R', 'C'][n] : ''}
                  </span>
                );
              })}
            </div>
            <small>{names[stateAt(i, tick)] || '—'}</small>
          </div>
        ))}
        <input
          className="scrub"
          type="range"
          min={1}
          max={cycles}
          value={tick}
          aria-label={en ? 'Cycle' : '当前周期'}
          onChange={(e) => select(+e.target.value)}
        />
        <div className="legend">
          {names.map((n, i) => (
            <span key={n}>
              <i className={'state' + i} />
              {n}
            </span>
          ))}
        </div>
      </div>
      <div className="labTools">
        <div className="transport">
          <button
            aria-label={en ? 'Restart' : '重置'}
            onClick={() => select(1)}
          >
            <RotateCcw />
          </button>
          <button
            aria-label={en ? 'Previous cycle' : '上一周期'}
            disabled={tick <= 1}
            onClick={() => select(tick - 1)}
          >
            <ChevronLeft />
          </button>
          <button
            onClick={() => {
              if (tick >= cycles) setStep(1);
              play(!playing);
            }}
          >
            {playing ? <Pause /> : <Play />}
            {playing ? (en ? 'Pause' : '暂停') : en ? 'Play' : '播放'}
          </button>
          <button
            aria-label={en ? 'Next cycle' : '下一周期'}
            disabled={tick >= cycles}
            onClick={() => select(tick + 1)}
          >
            <ChevronRight />
          </button>
        </div>
        <span>
          {en ? 'In order → out of order' : '顺序 → 乱序'} ·{' '}
          {schedule(false, lat).cycles} → {schedule(true, lat).cycles}{' '}
          {en ? 'cycles' : '周期'}
        </span>
      </div>
      <p className="cycleNote" aria-live={playing ? 'off' : 'polite'}>
        {issue} · {commit}
      </p>
      <p className="caption">
        {en
          ? 'Set LOAD to 4 cycles and compare cycle 3. In order, ADD waits for r1 and holds up MUL. Out of order, MUL issues early. This teaching model dispatches, issues and retires at most one instruction each per cycle. Results retire in order.'
          : '把 LOAD 设为 4 个周期，比较第 3 周期。顺序发射时，ADD 等待 r1，后面的 MUL 也得等。乱序发射时，MUL 可以先执行。教学模型每周期最多各派发、发射和提交一条指令，按序提交。'}
      </p>
    </>
  );
}

const times = [443, 85, 55.3, 43, 37];
const stages = [
  'OMP oversubscription',
  'OMP_NUM_THREADS=1',
  'PGO',
  'Classic I/O',
  'LTO',
];
export function Bench({ en }: LocaleProps) {
  const [base, setBase] = useState(0),
    [pick, setPick] = useState(4),
    [gpu, setGpu] = useState(false);
  const values = gpu ? [94.6, 99.9, 76.6, 87.9, 77.2, 90.8] : times;
  const labels = gpu
    ? [
        'H100 ×2 · mod',
        'H100 ×2 · LPT',
        'V100 ×4 SXM2 · mod',
        'V100 ×4 SXM2 · LPT',
        'V100 ×4 PCIe · mod',
        'V100 ×4 PCIe · LPT',
      ]
    : stages;
  const delta = values[pick] - values[pick - (pick % 2)];
  return (
    <>
      <div className="labTools">
        <div className="choices">
          {['WRF · Xeon', 'GPU · mumax3-opt'].map((t, i) => (
            <button
              key={t}
              aria-pressed={+gpu === i}
              onClick={() => {
                setGpu(!!i);
                setPick(i ? 1 : 4);
              }}
            >
              {t}
            </button>
          ))}
        </div>
        {!gpu && (
          <label>
            {en ? 'Baseline' : '对照'}{' '}
            <select
              aria-label={en ? 'Baseline' : '对照'}
              value={base}
              onChange={(e) => setBase(+e.target.value)}
            >
              <option value="0">443 s</option>
              <option value="1">85 s</option>
            </select>
          </label>
        )}
      </div>
      <div className="scope bars">
        <div className="readout">
          <span>
            {gpu
              ? en
                ? 'Scaling efficiency'
                : '多卡扩展效率'
              : en
                ? 'Relative speed'
                : '相对速度'}
          </span>
          <b>
            {gpu
              ? '+' + delta.toFixed(1) + ' pp'
              : (times[base] / times[pick]).toFixed(2) + '×'}
          </b>
        </div>
        {labels.map((t, i) => (
          <button key={t} aria-pressed={pick === i} onClick={() => setPick(i)}>
            <span>{t}</span>
            <span className="track">
              <i
                style={{ width: (100 * values[i]) / (gpu ? 100 : 443) + '%' }}
              />
            </span>
            <strong>
              {values[i]}
              {gpu ? '%' : ' s'}
            </strong>
          </button>
        ))}
      </div>
      <p className="caption">
        {gpu
          ? en
            ? 'Select a row to compare with modulo assignment on the same hardware in percentage points (pp). LPT assigns the longest jobs first.'
            : '点选一行，查看相对同一硬件取模分配的效率差值，单位为百分点。LPT 优先安排预计用时最长的任务。'
          : en
            ? 'Choose a stage and a baseline. The 443 s run oversubscribed CPU threads. The corrected baseline was 85 s. Each row includes the preceding changes.'
            : '点选阶段、切换对照，查看同一算例的相对速度。443 秒的初始配置线程超订，修正后为 85 秒。各阶段改动依次累积。'}
      </p>
      <a
        className="source"
        href={
          'https://github.com/LiaoZiqi-GZFLS/' +
          (gpu ? 'mumax3-opt' : 'wrf-hpc-optimizer')
        }
      >
        {en ? 'Measurement record' : '查看实测记录'} ↗
      </a>
    </>
  );
}

const buttons = [
  ['New', 32, 82],
  ['Open', 164, 82],
  ['Save', 296, 82],
  ['Share', 428, 82],
] as const;
export function Vision({ en }: LocaleProps) {
  const [selected, setSelected] = useState(2),
    [overlay, setOverlay] = useState(true);
  const [label, x, y] = buttons[selected];
  return (
    <>
      <div className="labTools">
        <button aria-pressed={overlay} onClick={() => setOverlay(!overlay)}>
          {en ? 'Show element IDs' : '显示元素编号'} · {overlay ? 'ON' : 'OFF'}
        </button>
        <span>568 × 186 px</span>
      </div>
      <div className="scope ground">
        <div className="mock">
          <svg
            viewBox="0 0 568 186"
            role="group"
            aria-label={en ? 'Demo toolbar' : '模拟工具栏'}
          >
            <circle cx="28" cy="25" r="5" fill="#e6908f" />
            <circle cx="45" cy="25" r="5" fill="#f4c673" />
            <circle cx="62" cy="25" r="5" fill="#4bd7bb" />
            <text x="284" y="30" textAnchor="middle" fill="#b9cdee">
              Notes.md
            </text>
            {buttons.map(([t, left, top], i) => (
              <g
                key={t}
                role="button"
                aria-label={t}
                aria-pressed={selected === i}
                tabIndex={0}
                onClick={() => setSelected(i)}
                onKeyDown={(e) => {
                  if (['Enter', ' '].includes(e.key)) {
                    e.preventDefault();
                    setSelected(i);
                  }
                }}
              >
                <rect
                  x={left}
                  y={top}
                  rx="7"
                  width="108"
                  height="52"
                  fill={i === selected ? '#3d68de' : '#23385d'}
                  stroke={overlay ? '#74f8db' : 'none'}
                />
                <text
                  fill="white"
                  textAnchor="middle"
                  x={left + 54}
                  y={top + 33}
                >
                  {t}
                </text>
                {overlay && (
                  <text x={left} y={top - 8} fill="#72f8db">
                    btn_{i + 1}
                  </text>
                )}
              </g>
            ))}
            <path
              stroke="#99fce3"
              fill="none"
              d={'M' + (x + 54) + ' 148v21h-20'}
            />
            <text x={x + 30} y="175" fill="#91ffed" textAnchor="end">
              {x + 54},108
            </text>
          </svg>
        </div>
        <div className="tokens">
          {buttons.map(([t, l, h], i) => (
            <button
              key={t}
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
            >
              [btn_{i + 1}] button &quot;{t}&quot; at ({l},{h},108,52)
            </button>
          ))}
        </div>
      </div>
      <div className="resolve" aria-live="polite">
        btn_{selected + 1} → {label} → ({x + 54}, {y + 26})
      </div>
      <p className="caption">
        {en
          ? 'Choose a control or a line of text. The target is the center of the bounding box. This fixed example follows Agent-View’s markup and never captures or controls your screen.'
          : '点击模拟按钮或右侧标记，定位结果取边框中心。示例沿用 Agent-View 的标记格式，使用固定控件，不读取或操作你的屏幕。'}
      </p>
    </>
  );
}
