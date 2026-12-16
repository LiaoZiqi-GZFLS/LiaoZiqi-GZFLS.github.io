import { Root, siteMetadata } from '@/components/Site';

export const metadata = siteMetadata(false);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Root en={false}>{children}</Root>;
}
