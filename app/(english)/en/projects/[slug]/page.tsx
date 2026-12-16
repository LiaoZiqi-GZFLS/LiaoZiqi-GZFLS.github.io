import { Navigation } from '@/components/Navigation';
import { Case, CaseProps, caseMeta } from '@/components/Case';
import { caseParams } from '@/config/cases';
export function generateStaticParams() {
  return caseParams();
}
export function generateMetadata({ params }: CaseProps) {
  return caseMeta(true, params.slug);
}
export default function Page({ params }: CaseProps) {
  return (
    <>
      <Navigation en={true} path={'/projects/' + params.slug + '/'} />
      <Case en={true} params={params} />
    </>
  );
}
