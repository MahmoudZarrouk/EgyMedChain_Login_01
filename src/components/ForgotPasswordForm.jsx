import { IdCard, Mail, Send } from 'lucide-react';
import { useState } from 'react';

export default function ForgotPasswordForm() {
  const [nationalId, setNationalId] = useState('');
  const isNationalIdComplete = nationalId.length === 14;
  const resolvedEmail = isNationalIdComplete ? 'moh***@mohp.gov.eg' : '';

  const handleSubmit = (event) => {
    event.preventDefault();
    window.location.hash = '#verify-code';
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <label className="field-group" htmlFor="reset-national-id">
        <span>الرقم القومي</span>
        <div className="input-shell">
          <IdCard size={20} strokeWidth={1.8} aria-hidden="true" />
          <input
            id="reset-national-id"
            name="nationalId"
            inputMode="numeric"
            autoComplete="username"
            maxLength="14"
            pattern="[0-9]{14}"
            value={nationalId}
            onChange={(event) => setNationalId(event.target.value.replace(/\D/g, '').slice(0, 14))}
            placeholder="أدخل الرقم القومي المرتبط بالحساب"
            required
          />
        </div>
      </label>

      <label className="field-group" htmlFor="reset-email">
        <span>البريد الإلكتروني</span>
        <div className="input-shell">
          <Mail size={20} strokeWidth={1.8} aria-hidden="true" />
          <input
            id="reset-email"
            name="email"
            type="email"
            autoComplete="email"
            value={resolvedEmail}
            readOnly
            placeholder="سيتم إظهار البريد المسجل تلقائيًا بعد إدخال الرقم القومي"
            required
          />
        </div>
        <small className="field-hint">
          سيتم جلب البريد من النظام تلقائيًا اعتمادًا على الرقم القومي عند الربط بالباكند.
        </small>
      </label>

      <button className="submit-button" type="submit" disabled={!isNationalIdComplete}>
        <Send size={20} strokeWidth={1.9} aria-hidden="true" />
        <span>إرسال كود التحقق</span>
      </button>
    </form>
  );
}
