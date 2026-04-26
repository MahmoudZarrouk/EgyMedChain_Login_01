import { useState } from 'react';
import { Eye, EyeOff, IdCard, LockKeyhole, LogIn } from 'lucide-react';

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [nationalId, setNationalId] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <label className="field-group" htmlFor="national-id">
        <span>الرقم القومي</span>
        <div className="input-shell">
          <IdCard size={20} strokeWidth={1.8} aria-hidden="true" />
          <input
            id="national-id"
            name="nationalId"
            inputMode="numeric"
            autoComplete="username"
            maxLength="14"
            pattern="[0-9]{14}"
            value={nationalId}
            onChange={(event) => setNationalId(event.target.value.replace(/\D/g, '').slice(0, 14))}
            placeholder="أدخل الرقم القومي المكون من 14 رقمًا"
            required
          />
        </div>
      </label>

      <label className="field-group" htmlFor="password">
        <span>كلمة المرور</span>
        <div className="input-shell">
          <LockKeyhole size={20} strokeWidth={1.8} aria-hidden="true" />
          <input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="أدخل كلمة المرور"
            required
          />
          <button
            className="icon-button"
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
            title={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
          >
            {showPassword ? (
              <EyeOff size={20} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Eye size={20} strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>
        </div>
      </label>

      <div className="form-options">
        <label className="checkbox-option">
          <input type="checkbox" />
          <span>تذكر هذا الجهاز</span>
        </label>
        <a href="#forgot-password">نسيت كلمة المرور؟</a>
      </div>

      <button className="submit-button" type="submit">
        <LogIn size={20} strokeWidth={1.9} aria-hidden="true" />
        <span>دخول المنظومة</span>
      </button>

      <div className="register-option">
        <span>ليس لديك حساب مفعل؟</span>
        <a href="#register">تسجيل جهة أو مستخدم جديد</a>
      </div>
    </form>
  );
}
