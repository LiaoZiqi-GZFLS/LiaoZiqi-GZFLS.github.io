import { Navigation } from '@/components/Navigation';
import { Case, CaseProps, caseMeta } from '@/components/Case';
import { caseParams } from '@/config/cases';
export function generateStaticParams() {
  return caseParams();
}
export function generateMetadata({ params }: CaseProps) {
  return caseMeta(false, params.slug);
}
export default function Page({ params }: CaseProps) {
  return (
    <>
      <Navigation en={false} path={'/projects/' + params.slug + '/'} />
      <Case en={false} params={params} />
    </>
  );
}
