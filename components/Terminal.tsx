'use client';

import { TerminalSquare, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { profile, LocaleProps } from '@/config/profile';
import { paths } from '@/config/cases';

export function Terminal({ en }: LocaleProps) {
  const box = useRef<HTMLDialogElement>(null),
    input = useRef<HTMLInputElement>(null),
    output = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<string[]>([]);
  const history = useRef<string[]>([]),
    pos = useRef(0);
  const help =
    'help   whoami   about   neofetch   ls projects   cat philosophy.txt   open <project>   lab   blog   theme   clear   exit';
  const title = en ? 'Local demo terminal' : '本地模拟终端';
  const base = en ? '/en' : '';
  function toggle() {
    const d = box.current;
    if (!d) return;
    if (d.open) d.close();
    else {
      d.showModal();
      input.current?.focus();
    }
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        e.key !== '`' ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.repeat ||
        e.isComposing
      )
        return;
      if (
        !box.current?.open &&
        (e.target as HTMLElement)?.closest(
          'input,select,textarea,[contenteditable=true]',
        )
      )
        return;
      e.preventDefault();
      toggle();
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  useEffect(() => {
    if (output.current) output.current.scrollTop = output.current.scrollHeight;
  }, [lines]);
  function submit() {
    const field = input.current;
    if (!field) return;
    const cmd = field.value.trim();
    if (!cmd) return;
    history.current = [...history.current, cmd].slice(-50);
    pos.current = history.current.length;
    field.value = '';
    const c = cmd.toLowerCase();
    let answer = '';
    switch (c) {
      case 'clear':
        setLines([]);
        return;
      case 'exit':
        box.current?.close();
        return;
      case 'help':
        answer = help;
        break;
      case 'whoami':
      case 'about':
        answer = 'Liao Ziqi @ SUSTech · Systems / HPC / AI agents';
        break;
      case 'ls':
      case 'ls projects':
      case 'ls projects/':
      case 'projects':
        answer = Object.values(paths).join('/  ') + '/';
        break;
      case 'cat philosophy.txt':
        answer = 'Benchmark first, implement second.';
        break;
      case 'neofetch':
        answer =
          '◢◤ LZQ   /   SUSTech\nCPU     Team clock · 105.887 MHz\nGPU     H100 stepping · 8.8×\nWRF     443 s → 37 s\nFILM    04:55 · render(t)';
        break;
      case 'lab':
        location.assign(base + '/lab/');
        return;
      case 'blog':
        location.assign(profile.social.blog);
        return;
      case 'theme': {
        const dark = document.documentElement.classList.toggle('dark');
        answer = dark ? 'dark' : 'light';
        try {
          localStorage.setItem('theme', answer);
        } catch {}
        break;
      }
      default: {
        const slug = c.replace(/^open /, '').replace(/\/$/, '');
        const target = Object.entries(paths).find(
          ([id, s]) => s === slug || id === slug,
        );
        if (c.startsWith('open ') && target) {
          location.assign(base + '/projects/' + target[1] + '/');
          return;
        }
        answer = en ? 'Unknown command. Try help.' : '未知命令，请输入 help。';
      }
    }
    setLines((old) => [...old, '$ ' + cmd, answer].slice(-100));
  }
  return (
    <>
      <button
        className="shellButton"
        aria-label={title}
        aria-keyshortcuts="`"
        title={title + ' (`)'}
        onClick={toggle}
      >
        <TerminalSquare />
      </button>
      <dialog
        ref={box}
        aria-label={title}
        className="shell"
        onClick={(e) => {
          if (e.target === box.current) box.current.close();
        }}
      >
        <div className="window">
          <div className="readout">
            <span>
              ● &nbsp; liaoziqi@sustech
              <span className="shellTitle"> · {title}</span>
            </span>
            <button onClick={toggle} aria-label={en ? 'Close' : '关闭'}>
              <X />
            </button>
          </div>
          <div className="output" ref={output} role="log">
            <p>
              {en
                ? 'Simulated shell · ↑ ↓ history · Esc to close'
                : '模拟终端 · ↑ ↓ 查看历史 · Esc 退出'}
            </p>
            <p>{help}</p>
            {lines.map((s, j) => (
              <p className={s.startsWith('$ ') ? 'prompt' : ''} key={j}>
                {s}
              </p>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <span>$</span>
            <input
              ref={input}
              autoComplete="off"
              autoCapitalize="off"
              maxLength={120}
              spellCheck={false}
              aria-label={en ? 'Command' : '输入命令'}
              placeholder="neofetch"
              onKeyDown={(e) => {
                if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
                e.preventDefault();
                pos.current = Math.max(
                  0,
                  Math.min(
                    history.current.length,
                    pos.current + (e.key === 'ArrowUp' ? -1 : 1),
                  ),
                );
                e.currentTarget.value = history.current[pos.current] || '';
              }}
            />
            <button type="submit" aria-label={en ? 'Run command' : '执行命令'}>
              ↵
            </button>
          </form>
        </div>
      </dialog>
    </>
  );
}
