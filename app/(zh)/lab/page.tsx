import { Navigation } from '@/components/Navigation';
import { Lab } from '@/components/Lab';
import { siteMetadata } from '@/components/Site';
export const metadata = siteMetadata(
  false,
  '/lab/',
  '交互实验室 · Liao Ziqi',
  '交互演示指令调度、微磁畴壁、性能对比、控件定位和创意编程。',
);
export default function Page() {
  return (
    <>
      <Navigation en={false} path="/lab/" />
      <Lab en={false} />
    </>
  );
}
