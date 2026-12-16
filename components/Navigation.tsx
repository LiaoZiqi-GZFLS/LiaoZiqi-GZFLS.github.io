'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Terminal } from './Terminal';
import { ThemeToggle } from './ThemeToggle';
import { profile, LocaleProps } from '@/config/profile';

export function Navigation({
  en,
  path = '/',
}: LocaleProps & { path?: string }) {
  const home = en ? '/en/' : '/';
  const prefix = path === '/' ? '' : home;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [raised, setRaised] = useState(false);
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('main > section, footer'),
    );
    const update = () => {
      const bottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      const current = sections.find(
        (s) => s.getBoundingClientRect().bottom > 110,
      );
      setRaised(window.scrollY > 20);
      setActive(
        bottom
          ? 'contact'
          : current && current.getBoundingClientRect().top <= 110
            ? current.id
            : '',
      );
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  useEffect(() => {
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, []);
  return (
    <nav className={raised ? 'raised' : ''} aria-label={en ? 'Main' : '主导航'}>
      <div className="wrap bar">
        <a
          href={path === '/' ? '#top' : home}
          className="brand"
          onClick={() => setOpen(false)}
        >
          {profile.name}
          <i />
        </a>
        <div id="menu" className={open ? 'expanded' : ''}>
          {[
            ['work', '项目', 'Work'],
            ['lab', '实验室', 'Lab'],
            ['timeline', '足迹', 'Milestones'],
            ['writing', '写作', 'Writing'],

            ['stack', '方向', 'Focus'],
            ['contact', '联系', 'Contact'],
          ].map(([id, zh, eng]) => (
            <a
              key={id}
              aria-current={
                (id === 'lab' ? path === '/lab/' : active === id)
                  ? 'location'
                  : undefined
              }
              href={id === 'lab' ? home + 'lab/' : prefix + '#' + id}
              onClick={() => setOpen(false)}
            >
              {en ? eng : zh}
            </a>
          ))}
        </div>
        <div className="controls">
          <a
            lang={en ? 'zh-CN' : 'en'}
            href={en ? path : '/en' + path}
            onClick={(e) => {
              e.currentTarget.hash = location.hash;
            }}
          >
            {en ? '中文' : 'EN'}
          </a>
          <Terminal en={en} />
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
