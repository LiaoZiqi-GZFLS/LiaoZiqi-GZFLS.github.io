'use client';

import { useState, useEffect } from 'react';
import { ArrowRight, Cpu, Magnet, BarChart3, Scan, Waves } from 'lucide-react';
import type { LocaleProps } from '@/config/profile';
import { labIds, LabId, labNames, paths } from '@/config/cases';
import { Pipeline, Bench, Vision } from './lab/Compute';
import { Field } from './lab/Field';

const icons = [Cpu, Magnet, BarChart3, Scan, Waves];
export function Lab({ en }: LocaleProps) {
  const [tab, select] = useState<LabId>('cpu');
  useEffect(() => {
    function sync() {
      select(labIds.find((id) => '#' + id === location.hash) || 'cpu');
    }
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  return (
    <main className="wrap labPage" id="top">
      <p className="eyebrow">LZQ / EXPERIMENTS</p>
      <h1>{en ? 'Interactive lab' : '交互实验室'}</h1>
      <div className="experiments">
        {labIds.map((id, n) => {
          const Icon = icons[n];
          return (
            <a
              href={'#' + id}
              key={id}
              aria-current={id === tab ? 'page' : undefined}
            >
              <Icon />
              {labNames[id][+en]}
            </a>
          );
        })}
      </div>
      <section key={tab} aria-label={labNames[tab][+en]} className="console">
        {tab === 'cpu' ? (
          <Pipeline en={en} />
        ) : tab === 'wrf' ? (
          <Bench en={en} />
        ) : tab === 'agent' ? (
          <Vision en={en} />
        ) : (
          <Field en={en} art={tab === 'film'} />
        )}
      </section>
      <div className="labBottom">
        <span>0{labIds.indexOf(tab) + 1} / 05</span>
        <a href={(en ? '/en' : '') + '/projects/' + paths[tab] + '/'}>
          {en ? 'Read the case study' : '阅读项目详解'} <ArrowRight />
        </a>
      </div>
    </main>
  );
}
