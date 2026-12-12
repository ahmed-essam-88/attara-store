import AdminPanel from '@/components/AdminPanel';
import { demoMode } from '@/lib/auth';
import { t } from '@/lib/i18n';

export const dynamic = 'force-dynamic';

export default async function Admin({ params }) {
  const { locale } = await params;
  const d = t(locale);
  return (
    <section className="wrap" style={{ paddingTop: 34, paddingBottom: 70 }}>
      <h1 style={{ fontSize: 'clamp(26px,4vw,38px)' }}>{d.admin.title}</h1>
      <p className="muted" style={{ marginBottom: 8 }}>{locale === 'ar' ? 'بيانات نماذج للمتجر ده بس. أي تعديل بيتحفظ في ملفات بيانات المشروع نفسه ومش بيوصل لأي مشروع تاني.' : 'Demo data for this sample shop only. Every change is written back to this project\u2019s own data files and cannot reach any other project.'}</p>
      <AdminPanel d={d} demo={demoMode()} />
    </section>
  );
}
