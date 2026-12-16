import { blogPosts } from '@/lib/blog';
import { profile, LocaleProps } from '@/config/profile';
import { ArrowUpRight } from 'lucide-react';

const titles: Record<number, string> = {
  38: 'Reclaiming disk space on a 59 GB server',
  37: 'Debugging a camera-to-LCD video pipeline on FPGA',
  36: 'Persistent SSH sessions with a remote keeper',
  35: 'Neural ArUco detection for OpenCV contrib',
  34: 'Retiming an out-of-order core for 105 MHz',
  33: 'Translating a desktop into text for an LLM',
  32: 'Rendering a music film frame by frame with WebGL2',
  31: 'Tuning WRF on 128 cores, from 443 to 37 seconds',
};
export function Blog({ en }: LocaleProps) {
  return (
    <section id="writing" className="wrap blockSpace">
      <div className="sectionTitle">
        <h2>{en ? 'Writing in Chinese' : '技术笔记'}</h2>
        <a href={profile.social.blog}>
          {en ? 'Blog' : '全部文章'}
          <ArrowUpRight />
        </a>
      </div>
      {blogPosts.slice(0, 6).map((p) => (
        <a
          className="post"
          key={p.slug}
          href={profile.social.blog + '/blog/' + p.slug + '/'}
        >
          <time dateTime={p.date}>{p.date}</time>
          <span lang={en && p.id && titles[p.id] ? 'en' : 'zh-CN'}>
            {en && p.id ? titles[p.id] || p.title : p.title}
          </span>
          <ArrowUpRight />
        </a>
      ))}
    </section>
  );
}
