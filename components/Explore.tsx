import {
  ArrowRight,
  ArrowUpRight,
  GitPullRequest,
  GitMerge,
} from 'lucide-react';
import { paths, upstream, events } from '@/config/cases';
import type { LocaleProps } from '@/config/profile';

export function Invitation({ en }: LocaleProps) {
  return (
    <div className="wrap">
      <a className="portal" href={(en ? '/en' : '') + '/lab/'}>
        <svg
          viewBox="0 0 600 200"
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          {Array.from({ length: 32 }, (_, i) => (
            <path
              key={i}
              d={
                'M0 ' +
                (70 + i * 5) +
                ' C 220 ' +
                (190 - i * 8) +
                ' 230 ' +
                (-180 + i * 12) +
                ' 375 ' +
                (80 + i * 5) +
                ' S 540 ' +
                (140 - 10 * i) +
                ' 650 ' +
                (130 - i * 6)
              }
              stroke={'hsl(' + (169 + i * 3) + ',90%,70%)'}
              strokeOpacity=".55"
              fill="none"
            />
          ))}
        </svg>
        <div>
          <small>LAB / 05</small>
          <strong>
            {en ? 'Explore the interactive lab' : '进入交互实验室'}{' '}
            <ArrowRight />
          </strong>
          <p>
            {en
              ? 'Step through a CPU cycle or move a magnetic domain wall.'
              : '单步执行指令，移动畴壁，或用代码生成光轨。'}
          </p>
        </div>
      </a>
    </div>
  );
}
export function History({ en }: LocaleProps) {
  return (
    <section className="wrap blockSpace" id="timeline">
      <h2>{en ? 'Open source' : '开源贡献'}</h2>
      <div className="upstream">
        {upstream.map(([name, num, repo, zh, eng, state]) => (
          <a key={num} href={'https://github.com/' + repo + '/pull/' + num}>
            <span className={state === 'Merged' ? 'merged' : 'openpr'}>
              {state === 'Merged' ? <GitMerge /> : <GitPullRequest />}
              {state} · #{num}
            </span>
            <h3>
              {name} <ArrowUpRight />
            </h3>
            <p>{en ? eng : zh}</p>
          </a>
        ))}
      </div>
      <p className="caption">
        {en
          ? 'Status checked on 17 Dec 2026. Each link opens the live discussion.'
          : '以上状态截至 2026 年 12 月 17 日。点击卡片查看最新讨论。'}
      </p>
      <div className="timeline">
        <h2>{en ? 'Milestones' : '项目时间线'}</h2>
        <ol>
          {events.map(([date, title, zh, eng, to]) => (
            <li key={date}>
              <a
                href={
                  to.startsWith('https')
                    ? to
                    : (en ? '/en' : '') +
                      '/projects/' +
                      paths[to as keyof typeof paths] +
                      '/'
                }
              >
                <time>{date}</time>
                <div>
                  <strong>{title}</strong>
                  <p>{en ? eng : zh}</p>
                </div>
                <ArrowUpRight />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
