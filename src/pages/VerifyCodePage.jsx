import { ArrowRight, ShieldCheck } from 'lucide-react';
import AuthVisual from '../components/AuthVisual.jsx';
import BrandHeader from '../components/BrandHeader.jsx';
import StatusPill from '../components/StatusPill.jsx';
import VerifyCodeForm from '../components/VerifyCodeForm.jsx';

export default function VerifyCodePage() {
  return (
    <main className="login-page" aria-label="صفحة إدخال كود التحقق">
      <div className="ambient-layer" aria-hidden="true">
        <span className="ambient-line ambient-line-one" />
        <span className="ambient-line ambient-line-two" />
        <span className="ambient-pulse ambient-pulse-one" />
        <span className="ambient-pulse ambient-pulse-two" />
      </div>

      <section className="auth-shell">
        <AuthVisual
          title="تأكيد هوية المستخدم قبل تعيين كلمة المرور الجديدة"
          description="أدخل كود التحقق المرسل إلى البريد الإلكتروني المسجل داخل المنظومة، ثم قم بتعيين كلمة مرور جديدة وفق ضوابط الأمان."
        />

        <aside className="auth-panel" aria-label="نموذج كود التحقق وتعيين كلمة المرور">
          <BrandHeader />

          <div className="auth-panel__intro">
            <StatusPill icon={ShieldCheck}>التحقق من الكود</StatusPill>
            <h2>إدخال كود التحقق</h2>
            <p>تم إرسال كود مكون من 6 أرقام إلى البريد المسجل: moh***@mohp.gov.eg</p>
          </div>

          <VerifyCodeForm />

          <a className="back-link" href="#forgot-password">
            <ArrowRight size={18} strokeWidth={1.9} aria-hidden="true" />
            تعديل بيانات الاستعادة
          </a>

          <footer className="auth-panel__footer">
            <span>الدعم الفني: 15335</span>
            <span>© وزارة الصحة والسكان</span>
          </footer>
        </aside>
      </section>
    </main>
  );
}
