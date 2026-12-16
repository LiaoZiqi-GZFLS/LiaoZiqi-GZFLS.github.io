'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { profile, LocaleProps } from '@/config/profile';

export function Navigation({ en }: LocaleProps) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, []);
  return (
    <nav aria-label={en ? 'Main' : '主导航'}>
      <div className="wrap bar">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          {profile.name}
          <i />
        </a>
        <div id="menu" className={open ? 'expanded' : ''}>
          {[
            ['work', '项目', 'Work'],
            ['writing', '写作', 'Writing'],
            ['stack', '方向', 'Focus'],
            ['contact', '联系', 'Contact'],
          ].map(([id, zh, eng]) => (
            <a key={id} href={'#' + id} onClick={() => setOpen(false)}>
              {en ? eng : zh}
            </a>
          ))}
        </div>
        <div className="controls">
          <a
            lang={en ? 'zh-CN' : 'en'}
            href={en ? '/' : '/en/'}
            onClick={(e) => {
              e.currentTarget.hash = location.hash;
            }}
          >
            {en ? '中文' : 'EN'}
          </a>
          <ThemeToggle en={en} />
          <button
            className="mobile"
            aria-controls="menu"
            aria-expanded={open}
            aria-label={en ? 'Menu' : '菜单'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </nav>
  );
}
