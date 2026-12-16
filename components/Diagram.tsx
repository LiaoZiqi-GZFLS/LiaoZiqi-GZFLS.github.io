'use client';

import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { ProjectId } from '@/config/projects';

const ink = 'currentColor',
  blue = 'var(--accent)';
const labels = {
  cpu: ['前端时序 · 示意', 'Front-end timing · schematic'],
  mumax: ['H100 · 相对推进吞吐', 'H100 · relative throughput'],
  wrf: ['128 核 · 算例耗时', '128 cores · elapsed time'],
  agent: ['示例 · 控件定位', 'Example · grounding'],
  remote: ['会话重连 · 示意', 'Session recovery · schematic'],
  film: ['画面生成 · 示意', 'Frame generation · schematic'],
};
function Chart({ solver, en }: { solver: boolean; en: boolean }) {
  const values = solver ? ['1.0×', '8.8×'] : ['443 s', '37 s'];
  const widths = solver ? [384 / 8.8, 384] : [384, (384 * 37) / 443];
  return (
    <>
      {widths.map((w, i) => (
        <g key={i} transform={'translate(0 ' + i * 60 + ')'}>
          <text x="28" y="68">
            {
              (solver
                ? ['mumax³ · Heun', 'batchsolver']
                : en
                  ? ['Baseline', 'Optimized']
                  : ['原始配置', '优化后'])[i]
            }
          </text>
          <text x="412" y="68" textAnchor="end" fill={i ? blue : ink}>
            {values[i]}
          </text>
          <path d="M28 85H412" stroke={ink} opacity=".08" strokeWidth="11" />
          <path
            d={'M28 85h' + w}
            stroke={i ? blue : ink}
            opacity={i ? 1 : 0.45}
            strokeWidth="11"
          />
        </g>
      ))}
    </>
  );
}
export function Diagram({ id, en }: { id: ProjectId; en: boolean }) {
  const [before, setBefore] = useState(false);
  const label = labels[id][Number(en)];
  return (
    <div className={'diagram ' + id}>
      <svg
        viewBox="0 0 440 180"
        role="img"
        aria-label={label}
        fill="currentColor"
      >
        <text x="28" y="29" className="chartTitle">
          {label}
        </text>
        {id === 'cpu' && (
          <>
            <path
              d="M64 94H378"
              stroke={ink}
              strokeOpacity=".2"
              strokeWidth="2"
            />
            <path
              className="pulse"
              d="M64 94H378"
              stroke={before ? 'var(--warn)' : blue}
              strokeWidth="3"
              strokeDasharray="7 12"
            />
            {['COMMIT', before ? '' : 'REG', 'FETCH'].map(
              (t, i) =>
                t && (
                  <g key={t} transform={'translate(' + (76 + i * 144) + ' 94)'}>
                    <rect
                      x="-47"
                      y="-21"
                      width="94"
                      height="42"
                      rx="6"
                      stroke={i === 1 ? blue : ink}
                      fill="var(--panel)"
                    />
                    <text y="5" textAnchor="middle" fill={i === 1 ? blue : ink}>
                      {t}
                    </text>
                  </g>
                ),
            )}
            <text x="28" y="153" fill={before ? 'var(--warn)' : blue}>
              Setup WNS {before ? '−0.098' : '+0.035'} ns
            </text>
          </>
        )}
        {(id === 'mumax' || id === 'wrf') && (
          <Chart solver={id === 'mumax'} en={en} />
        )}
        {id === 'agent' && (
          <>
            <rect
              x="28"
              y="48"
              width="170"
              height="109"
              rx="8"
              fill="var(--panel)"
              stroke={ink}
            />
            <path d="M28 72H198" stroke={ink} opacity=".3" />
            {[42, 53, 64].map((x) => (
              <circle key={x} cx={x} cy="60" r="3" />
            ))}
            <rect x="96" y="108" width="88" height="36" rx="6" fill={blue} />
            <text x="140" y="131" fill="var(--panel)" textAnchor="middle">
              Save
            </text>
            <path
              d="M140 126L240 81H265"
              stroke={blue}
              strokeDasharray="4 3"
              fill="none"
            />
            <text x="270" y="85" fill={blue}>
              [07] Save
            </text>
            <text x="270" y="116">
              click(140,126)
            </text>
          </>
        )}
        {id === 'remote' && (
          <>
            <rect
              x="28"
              y="48"
              width="384"
              height="109"
              rx="8"
              fill="var(--panel)"
              stroke={ink}
            />
            <text x="47" y="79">
              $ ssh compute
            </text>
            <text x="47" y="108" fill={blue}>
              ↳ keeper · session 01
            </text>
            <text x="47" y="137">
              {' '}
              reconnect → running ▍
            </text>
          </>
        )}
        {id === 'film' && (
          <>
            {Array.from({ length: 88 }, (_, j) => {
              const h =
                4 + Math.abs(Math.sin(j * 0.54) * Math.cos(j * 0.099)) * 37;
              return (
                <path
                  key={j}
                  d={'M' + (29 + j * 4.36) + ' ' + (91 - h) + 'v' + 2 * h}
                  stroke={j < 56 ? blue : ink}
                  strokeWidth="2.6"
                  opacity={j < 56 ? 1 : 0.4}
                />
              );
            })}
            <path d="M271 45V137" stroke={ink} />
            <text x="28" y="157">
              render(t)
            </text>
            <text x="412" y="157" textAnchor="end">
              03:07 / 04:55
            </text>
          </>
        )}
      </svg>
      {id === 'cpu' && (
        <button
          type="button"
          onClick={() => setBefore(!before)}
          aria-pressed={before}
        >
          <RotateCcw />
          {before
            ? en
              ? 'Show after'
              : '看重构后'
            : en
              ? 'Show before'
              : '看重构前'}
        </button>
      )}
    </div>
  );
}
