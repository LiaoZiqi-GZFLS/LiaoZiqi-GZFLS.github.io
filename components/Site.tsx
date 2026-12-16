import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { profile, LocaleProps } from '@/config/profile';
import { Navigation } from './Navigation';
import { Hero } from './Hero';
import { Projects } from './Projects';
import { Blog } from './Blog';
import { Stack } from './Stack';
import { Contact } from './Contact';
import '@/app/globals.css';

export function siteMetadata(en: boolean): Metadata {
  const title = en
    ? 'Liao Ziqi · Systems, HPC & AI Agents'
    : 'Liao Ziqi · 计算机系统、高性能计算与智能体';
  const description = en
    ? 'Processor timing, GPU micromagnetics, WRF optimization and desktop agents at SUSTech.'
    : '南方科技大学 Liao Ziqi 的项目与笔记，涵盖乱序处理器、GPU 微磁仿真、WRF 优化与桌面智能体。';
  const url = en ? '/en/' : '/';
  return {
    metadataBase: new URL('https://liaoziqi-gzfls.github.io'),
    title,
    description,
    alternates: {
      canonical: url,
      languages: { 'zh-CN': '/', en: '/en/', 'x-default': '/' },
    },
    icons: { icon: profile.avatar },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      locale: en ? 'en_US' : 'zh_CN',
      images: [profile.avatar],
    },
    twitter: { card: 'summary', title, description, images: [profile.avatar] },
  };
}
export function Root({
  en,
  children,
}: LocaleProps & { children: React.ReactNode }) {
  return (
    <html lang={en ? 'en' : 'zh-CN'} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(()=>{let t;try{t=localStorage.getItem('theme')}catch{}document.documentElement.classList.toggle('dark',t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches)})()`,
          }}
        />
      </head>
      <body className={GeistSans.variable + ' ' + GeistMono.variable}>
        {children}
      </body>
    </html>
  );
}
export function Site({ en }: LocaleProps) {
  return (
    <>
      <a className="skip" href="#work">
        {en ? 'Skip to work' : '跳到项目'}
      </a>
      <Navigation en={en} />
      <main>
        <Hero en={en} />
        <Projects en={en} />
        <Blog en={en} />
        <Stack en={en} />
      </main>
      <Contact en={en} />
    </>
  );
}
