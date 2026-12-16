import { profile, LocaleProps } from '@/config/profile';
import { ArrowUpRight } from 'lucide-react';

export function Contact({ en }: LocaleProps) {
  return (
    <footer id="contact" className="wrap blockSpace">
      <h2>{en ? 'Get in touch' : '联系我'}</h2>
      <p>
        {en
          ? 'Questions about a benchmark or a design choice? Open an issue on the project or leave a comment on the blog.'
          : '想讨论某项测试或设计取舍？欢迎在对应仓库提 Issue，或在博客文章下留言。'}
      </p>
      <div className="links">
        {Object.entries(profile.social).map(([k, v], i) => (
          <a key={k} href={v}>
            {['GitHub', en ? 'Blog' : '博客', 'CSDN', 'bilibili'][i]}{' '}
            <ArrowUpRight />
          </a>
        ))}
      </div>
      <div className="credits">
        <span>© 2026 {profile.name}</span>
        <a href="#top">{en ? 'Back to top' : '返回顶部'} ↑</a>
      </div>
    </footer>
  );
}
