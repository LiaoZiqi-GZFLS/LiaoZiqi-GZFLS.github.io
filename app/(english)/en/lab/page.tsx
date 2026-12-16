import { Navigation } from '@/components/Navigation';
import { Lab } from '@/components/Lab';
import { siteMetadata } from '@/components/Site';
export const metadata = siteMetadata(
  true,
  '/lab/',
  'Interactive lab · Liao Ziqi',
  'Interactive CPU scheduling, magnetic domains, benchmarking, grounding and creative coding.',
);
export default function Page() {
  return (
    <>
      <Navigation en={true} path="/lab/" />
      <Lab en={true} />
    </>
  );
}
