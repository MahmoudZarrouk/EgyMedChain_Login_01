import { Landmark } from 'lucide-react';
import BrandHeader from '../components/BrandHeader.jsx';
import AuthVisual from '../components/AuthVisual.jsx';
import LoginForm from '../components/LoginForm.jsx';
import StatusPill from '../components/StatusPill.jsx';

export default function LoginPage() {
  return (
    <main className="login-page" aria-label="صفحة تسجيل الدخول إلى منظومة إيجي ميد تشين">
      <div className="ambient-layer" aria-hidden="true">
        <span className="ambient-line ambient-line-one" />
        <span className="ambient-line ambient-line-two" />
        <span className="ambient-pulse ambient-pulse-one" />
        <span className="ambient-pulse ambient-pulse-two" />
      </div>

      <section className="auth-shell">
        <AuthVisual />

        <aside className="auth-panel" aria-label="نموذج تسجيل الدخول">
          <BrandHeader />

          <div className="auth-panel__intro">
            <StatusPill icon={Landmark}>بوابة الدخول الرسمية</StatusPill>
            <h2>تسجيل الدخول</h2>
            <p>يرجى إدخال بيانات الاعتماد للوصول إلى لوحة تحكم EgyMedChain.</p>
          </div>

          <LoginForm />

          <footer className="auth-panel__footer">
            <span>الدعم الفني: 15335</span>
            <span>© وزارة الصحة والسكان</span>
          </footer>
        </aside>
      </section>
    </main>
  );
}
