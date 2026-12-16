import { ArrowUpRight, Github } from 'lucide-react';
import { profile, LocaleProps } from '@/config/profile';
import { projects } from '@/config/projects';
import { Diagram } from './Diagram';

export function Projects({ en }: LocaleProps) {
  const i = Number(en);
  return (
    <section className="wrap blockSpace" id="work">
      <div className="sectionTitle">
        <h2>{en ? 'Selected work' : '精选项目'}</h2>
        <a href={profile.social.github + '?tab=repositories'}>
          {en ? 'All repositories' : '全部仓库'} <ArrowUpRight />
        </a>
      </div>
      <div className="works">
        {projects.map((project) => {
          const url = profile.social.github + '/' + project.repo;
          const suffix = en ? '.md' : '.zh-CN.md';
          return (
            <article key={project.id} id={project.id}>
              <Diagram id={project.id} en={en} />
              <div className="copy">
                <p className="tags">{project.tags}</p>
                <h3>
                  <a href={url}>{project.title[i]}</a>
                </h3>
                <p>{project.summary[i]}</p>
                <p>{project.result[i]}</p>
                <div className="links">
                  <a href={url}>
                    <Github /> {en ? 'Code' : '代码'}
                  </a>
                  {'docs' in project ? (
                    <>
                      <a href={project.docs + 'verification_report' + suffix}>
                        {en ? 'Validation' : '精度验证'} <ArrowUpRight />
                      </a>
                      <a href={project.docs + 'OPTIMIZATION_LOG' + suffix}>
                        {en ? 'Run log' : '实验日志'} <ArrowUpRight />
                      </a>
                    </>
                  ) : (
                    <a href={project.article}>
                      {en ? 'Write-up (中文)' : '技术复盘'} <ArrowUpRight />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
