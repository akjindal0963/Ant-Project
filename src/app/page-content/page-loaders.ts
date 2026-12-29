import { ResolveFn } from '@angular/router';
import { isHidden, movedPages } from '../hidden-services';
import { PageContent } from './page-content.model';

/** One lazily loaded file per page, keyed by the last part of its address. */
const pageLoaders: Record<string, () => Promise<{ page: PageContent }>> = {
  'about-us': () => import('./pages/about-us'),
  'ant-control': () => import('./pages/ant-control'),
  'bed-bug-control': () => import('./pages/bed-bug-control'),
  'bee-management': () => import('./pages/bee-management'),
  'carpet-beetle-control': () => import('./pages/carpet-beetle-control'),
  'carpet-moth-control': () => import('./pages/carpet-moth-control'),
  'cockroach-control': () => import('./pages/cockroach-control'),
  'commercial-childcare-pest-control': () => import('./pages/commercial-childcare-pest-control'),
  'commercial-food-manufacturing-pest-control': () => import('./pages/commercial-food-manufacturing-pest-control'),
  'commercial-hotel-pest-control': () => import('./pages/commercial-hotel-pest-control'),
  'commercial-office-retail-pest-control': () => import('./pages/commercial-office-retail-pest-control'),
  'commercial-pest-control': () => import('./pages/commercial-pest-control'),
  'commercial-property-manager-pest-control': () => import('./pages/commercial-property-manager-pest-control'),
  'commercial-restaurant-pest-control': () => import('./pages/commercial-restaurant-pest-control'),
  'commercial-school-pest-control': () => import('./pages/commercial-school-pest-control'),
  'commercial-warehouse-pest-control': () => import('./pages/commercial-warehouse-pest-control'),
  'contact-us': () => import('./pages/contact-us'),
  'early-signs-termites': () => import('./pages/early-signs-termites'),
  'end-of-lease-pest-control': () => import('./pages/end-of-lease-pest-control'),
  'faqs': () => import('./pages/faqs'),
  'flea-control': () => import('./pages/flea-control'),
  'general-pest-control': () => import('./pages/general-pest-control'),
  'how-often-pest-control': () => import('./pages/how-often-pest-control'),
  'mealybug-control': () => import('./pages/mealybug-control'),
  'millipede-control': () => import('./pages/millipede-control'),
  'pest-control-cost-guide': () => import('./pages/pest-control-cost-guide'),
  'pest-control-guides': () => import('./pages/pest-control-guides'),
  'pest-protection-plans': () => import('./pages/pest-protection-plans'),
  'possum-management': () => import('./pages/possum-management'),
  'pre-purchase-inspection': () => import('./pages/pre-purchase-inspection'),
  'prepare-for-pest-control': () => import('./pages/prepare-for-pest-control'),
  'pricing': () => import('./pages/pricing'),
  'privacy-policy': () => import('./pages/privacy-policy'),
  'residential-pest-control': () => import('./pages/residential-pest-control'),
  'rodent-control': () => import('./pages/rodent-control'),
  'service-areas': () => import('./pages/service-areas'),
  'service-commitment': () => import('./pages/service-commitment'),
  'silverfish-control': () => import('./pages/silverfish-control'),
  'spider-control': () => import('./pages/spider-control'),
  'termite-barriers': () => import('./pages/termite-barriers'),
  'termite-inspections': () => import('./pages/termite-inspections'),
  'termite-prevention': () => import('./pages/termite-prevention'),
  'termite-treatment': () => import('./pages/termite-treatment'),
  'terms-and-conditions': () => import('./pages/terms-and-conditions'),
  'wasp-control': () => import('./pages/wasp-control')
};

const isGone = (slug: string): boolean => isHidden(slug) || Object.hasOwn(movedPages, slug);

/** Drops cards and links in the page wording that lead to a service not offered yet or a page put away. */
function withoutHidden<T>(value: T): T {
  if (Array.isArray(value)) {
    return value
      .filter(item => !isGone(String(item?.href ?? '').split('/').pop()!.split('#')[0]))
      .map(withoutHidden) as T;
  }
  if (value === null || typeof value !== 'object') return value;
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, withoutHidden(item)])) as T;
}

export interface ResolvedPage { slug: string; content?: PageContent; }

/** Loads the words before the page opens, so links to a #section have somewhere to land. */
export const resolvePage: ResolveFn<ResolvedPage> = async route => {
  const slug = route.paramMap.get('slug') ?? (route.data['slug'] as string | undefined) ?? '';
  const load = Object.hasOwn(pageLoaders, slug) ? pageLoaders[slug] : undefined;
  return { slug, content: withoutHidden((await load?.())?.page) };
};
