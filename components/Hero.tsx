import { ArrowDown, ArrowUpRight, Github } from 'lucide-react';
import { metrics, profile, LocaleProps } from '@/config/profile';
import Image from 'next/image';

export function Hero({ en }: LocaleProps) {
  return (
    <header className="hero" id="top">
      <div className="wrap heroInner">
        <div className="intro">
          <p className="eyebrow">Systems · HPC · AI Agents</p>
          <h1>{profile.name}</h1>
          <h2>
            {en ? 'Benchmark first, implement second.' : '先测量，再设计。'}
          </h2>
          <p className="bio">
            {en
              ? 'I study computer systems at SUSTech. I work on CPU timing, GPU micromagnetic simulations and tools that let language models operate a desktop.'
              : '我在南方科技大学学习计算机系统，做过乱序处理器的时序优化和 GPU 微磁仿真加速，也在研究怎么让语言模型操作桌面。'}
          </p>
          <div className="actions">
            <a className="primary" href="#work">
              {en ? 'Projects' : '看项目'}
              <ArrowDown />
            </a>
            <a href={profile.social.github}>
              <Github />
              GitHub
            </a>
            <a href={profile.social.blog}>
              {en ? 'Blog' : '博客'}
              <ArrowUpRight />
            </a>
          </div>
        </div>
        <div className="portrait">
          <Image
            priority
            src={profile.avatar}
            width={420}
            height={420}
            alt=""
          />
          <span>SUSTech / CS</span>
        </div>
        <div className="numbers">
          {metrics.map(([id, value, zh, eng]) => (
            <a key={id} href={'#' + id}>
              <b>{value}</b>
              <span>
                {en ? eng : zh} <ArrowDown />
              </span>
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
