import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { getProducts } from '@/lib/store';
import { categories, catName, t } from '@/lib/i18n';

export default async function Home({ params }) {
  const { locale } = await params;
  const d = t(locale);
  const products = await getProducts();
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const steps = locale === 'ar'
    ? [['اختار', 'حداشر حاجة بس، وكل واحدة موصوفة بصراحة: الريحة والثبات والاستخدام.'], ['حوّل', 'فودافون كاش أو إنستاباي على 01203151804، واكتب رقم التحويل.'], ['نتأكد ونجهز', 'بنراجع التحويل بإيدينا ونبعت الطلب، وتقدر تتابع حالته برقم الطلب.']]
    : [['Choose', 'Eleven things only, each described honestly: the smell, how long it lasts and what it is for.'], ['Transfer', 'Vodafone Cash or InstaPay on 01203151804, then enter the transfer reference.'], ['Confirmed by hand', 'We check the transfer ourselves and send the order. Track it any time with the order number.']];
  return (
    <>
      <section className="hero wrap">
        <p className="kicker">{d.hero.kicker}</p>
        <h1>{d.hero.title}</h1>
        <p>{d.hero.sub}</p>
        <form className="searchbar" action={`/${locale}/shop`}>
          <input name="q" placeholder={d.search.placeholder} aria-label={d.search.label} />
          <button className="btn primary" type="submit">{d.search.button}</button>
        </form>
        <div className="cats">
          <Link href={`/${locale}/shop`} aria-current="true">{d.filters.all}</Link>
          {categories.map((c) => (
            <Link key={c.id} href={`/${locale}/shop?cat=${c.id}`}>{catName(c.id, locale)}</Link>
          ))}
        </div>
      </section>

      <section className="wrap">
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 16 }}>
          <h2 style={{ fontSize: 24 }}>{locale === 'ar' ? 'مختار من البيت' : 'From the house'}</h2>
          <Link href={`/${locale}/shop`} className="muted" style={{ fontSize: 12.5, letterSpacing: '.14em', textTransform: 'uppercase' }}>{d.hero.cta} →</Link>
        </div>
        <div className="grid">{featured.map((p) => <ProductCard key={p.slug} p={p} locale={locale} />)}</div>
      </section>

      <section className="wrap" style={{ borderTop: '1px solid var(--line)', paddingTop: 34 }}>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 30 }}>
          {steps.map(([h, b], i) => (
            <div key={h}>
              <p style={{ fontSize: 11, letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--gold)' }}>0{i + 1}</p>
              <h3 style={{ fontSize: 20, margin: '8px 0 6px' }}>{h}</h3>
              <p style={{ color: 'var(--ink-2)', fontSize: 14.5 }}>{b}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
