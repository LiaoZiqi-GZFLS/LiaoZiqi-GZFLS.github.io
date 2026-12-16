import { notFound } from 'next/navigation';
import { ChevronRight, ArrowUpRight, ArrowLeft, Github } from 'lucide-react';
import { projects } from '@/config/projects';
import { paths, cases } from '@/config/cases';
import { profile } from '@/config/profile';
import { Diagram } from './Diagram';
import { siteMetadata } from './Site';

export type CaseProps = { params: { slug: string } };
function find(slug: string) {
  const project = projects.find((p) => paths[p.id] === slug);
  if (!project) notFound();
  return project;
}
export function caseMeta(en: boolean, slug: string) {
  const p = find(slug);
  return siteMetadata(
    en,
    '/projects/' + slug + '/',
    p.title[+en] + ' · Liao Ziqi',
    p.summary[+en],
  );
}
export function Case({ en, params }: { en: boolean } & CaseProps) {
  const p = find(params.slug),
    i = +en,
    c = cases[p.id],
    n = projects.indexOf(p),
    next = projects[(n + 1) % projects.length];
  const root = en ? '/en/' : '/';
  const url = profile.social.github + '/' + p.repo;
  return (
    <main className="wrap story" id="top">
      <a className="back" href={root + '#' + p.id}>
        <ArrowLeft />
        {en ? 'All projects' : '返回项目'}
      </a>
      <div className="caseHeader">
        <div>
          <p className="eyebrow">
            0{n + 1} / {p.tags}
          </p>
          <h1>{p.title[i]}</h1>
          <p>{p.summary[i]}</p>
          <div className="actions">
            <a className="primary" href={url}>
              <Github />
              {en ? 'Source' : '源代码'}
            </a>
            {p.id !== 'remote' && (
              <a href={root + 'lab/#' + p.id}>
                {en ? 'Try the lab' : '进入实验室'} <ArrowUpRight />
              </a>
            )}
          </div>
        </div>
        <Diagram id={p.id} en={en} />
      </div>
      <div className="flow">
        {c.flow.map((t, j) => (
          <div key={t}>
            <span>0{j + 1}</span>
            {t}
            {j < 3 && <ChevronRight />}
          </div>
        ))}
      </div>
      <div className="narrative">
        {[c.challenge, c.method, c.check].map((body, j) => (
          <section key={j}>
            <h2>
              {
                (en
                  ? ['The problem', 'Design choices', 'Verification']
                  : ['问题背景', '设计取舍', '验证与边界'])[j]
              }
            </h2>
            <div>
              <p>{body[i]}</p>
              {j === 2 && <strong>{p.result[i]}</strong>}
            </div>
          </section>
        ))}
      </div>
      <div className="links">
        {c.source !== url && (
          <a
            href={
              !en && p.id === 'mumax'
                ? c.source.replace('.md', '.zh-CN.md')
                : c.source
            }
          >
            {
              {
                cpu: en ? 'Design PDF' : '设计文档',
                mumax: en ? 'Verification' : '验证报告',
                wrf: en ? 'Test matrix' : '测试矩阵',
                agent: en ? 'Benchmark' : '复现脚本',
                remote: '',
                film: '',
              }[p.id]
            }
            <ArrowUpRight />
          </a>
        )}
        <a
          href={
            'article' in p
              ? p.article
              : p.docs + 'OPTIMIZATION_LOG' + (en ? '.md' : '.zh-CN.md')
          }
        >
          {'article' in p
            ? en
              ? 'Write-up (中文)'
              : '技术复盘'
            : en
              ? 'Experiment log'
              : '实验日志'}
          <ArrowUpRight />
        </a>
      </div>
      <a className="nextCase" href={root + 'projects/' + paths[next.id] + '/'}>
        {en ? 'Next' : '下一个'} · {next.title[i]}
        <ChevronRight />
      </a>
    </main>
  );
}
