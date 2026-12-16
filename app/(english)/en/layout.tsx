import { Root, siteMetadata } from '@/components/Site';

export const metadata = siteMetadata(true);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Root en={true}>{children}</Root>;
}
