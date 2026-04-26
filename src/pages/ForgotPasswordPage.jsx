import { ArrowRight, KeyRound, MailCheck } from 'lucide-react';
import AuthVisual from '../components/AuthVisual.jsx';
import BrandHeader from '../components/BrandHeader.jsx';
import ForgotPasswordForm from '../components/ForgotPasswordForm.jsx';
import StatusPill from '../components/StatusPill.jsx';

export default function ForgotPasswordPage() {
  return (
    <main className="login-page" aria-label="صفحة استعادة كلمة المرور">
      <div className="ambient-layer" aria-hidden="true">
        <span className="ambient-line ambient-line-one" />
        <span className="ambient-line ambient-line-two" />
        <span className="ambient-pulse ambient-pulse-one" />
        <span className="ambient-pulse ambient-pulse-two" />
      </div>

      <section className="auth-shell">
        <AuthVisual
          title="استعادة آمنة لحسابات المستخدمين داخل المنظومة الصحية"
          description="تتم عملية تعيين كلمة المرور من خلال البريد الإلكتروني المسجل لدى الجهة الصحية، مع الحفاظ على سرية بيانات الدخول وربطها بالرقم القومي."
        />

        <aside className="auth-panel" aria-label="نموذج استعادة كلمة المرور">
          <BrandHeader />

          <div className="auth-panel__intro">
            <StatusPill icon={KeyRound}>استعادة كلمة المرور</StatusPill>
            <h2>تعيين كلمة مرور جديدة</h2>
            <p>أدخل البريد الإلكتروني المسجل وسيتم إرسال رابط آمن لتعيين كلمة المرور.</p>
          </div>

          <ForgotPasswordForm />

          <a className="back-link" href="#login">
            <ArrowRight size={18} strokeWidth={1.9} aria-hidden="true" />
            العودة إلى تسجيل الدخول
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
