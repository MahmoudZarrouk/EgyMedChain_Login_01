import { Building2, Network, Pill, ShieldCheck } from 'lucide-react';
import StatusPill from './StatusPill.jsx';
import HeroImage from '../assets/images/egypt-health-operations.png';
import EgyptFlag from '../assets/logos/egypt-flag-official.svg';

const systemStats = [
  { icon: Building2, label: 'الجهات المتصلة', value: 'وزارة الصحة / الصيدليات / المخازن' },
  { icon: Pill, label: 'نطاق الخدمة', value: 'تتبع وإدارة الدواء وطنياً' },
  { icon: Network, label: 'حالة الربط', value: 'قناة مؤمنة للبيانات الصحية' },
];

export default function AuthVisual({
  title = 'إدارة موحدة لسلاسل الإمداد الدوائي داخل جمهورية مصر العربية',
  description = 'منصة حكومية رقمية تربط الجهات الصحية وشركاء الدواء عبر واجهة دخول مؤمنة، مصممة لدعم الحوكمة والرقابة وسرعة الوصول إلى البيانات.',
}) {
  return (
    <div className="visual-panel">
      <img
        className="visual-panel__image"
        src={HeroImage}
        alt="مركز عمليات صحي مصري حديث يعرض منظومة إدارة الدواء والرعاية الصحية"
      />
      <div className="visual-panel__shade" aria-hidden="true" />
      <img
        className="visual-panel__flag"
        src={EgyptFlag}
        alt=""
        aria-hidden="true"
      />

      <div className="visual-panel__content">
        <StatusPill icon={ShieldCheck}>منظومة وطنية مؤمنة</StatusPill>
        <h1>{title}</h1>
        <p>{description}</p>

        <div className="visual-panel__stats" aria-label="ملخص المنظومة">
          {systemStats.map((item) => (
            <article className="system-stat" key={item.label}>
              <item.icon size={20} strokeWidth={1.8} aria-hidden="true" />
              <div>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
