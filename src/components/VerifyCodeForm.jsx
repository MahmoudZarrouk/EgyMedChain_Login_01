import { Eye, EyeOff, KeyRound, LockKeyhole, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const CODE_LENGTH = 6;
const INITIAL_SECONDS = 60;

export default function VerifyCodeForm() {
  const [digits, setDigits] = useState(Array(CODE_LENGTH).fill(''));
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (secondsLeft <= 0) return undefined;

    const timerId = window.setInterval(() => {
      setSecondsLeft((value) => Math.max(value - 1, 0));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [secondsLeft]);

  const updateDigit = (index, value) => {
    const nextValue = value.replace(/\D/g, '').slice(-1);
    const nextDigits = [...digits];
    nextDigits[index] = nextValue;
    setDigits(nextDigits);

    if (nextValue && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (event) => {
    event.preventDefault();
    const pastedCode = event.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, CODE_LENGTH)
      .split('');

    if (!pastedCode.length) return;

    const nextDigits = Array(CODE_LENGTH).fill('');
    pastedCode.forEach((digit, index) => {
      nextDigits[index] = digit;
    });
    setDigits(nextDigits);
    inputRefs.current[Math.min(pastedCode.length, CODE_LENGTH) - 1]?.focus();
  };

  const handleResend = () => {
    setDigits(Array(CODE_LENGTH).fill(''));
    setSecondsLeft(INITIAL_SECONDS);
    inputRefs.current[0]?.focus();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  const code = digits.join('');
  const canSubmit =
    code.length === CODE_LENGTH &&
    newPassword.length >= 8 &&
    newPassword === confirmPassword;

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <div className="field-group">
        <span id="verification-code-label">كود التحقق</span>
        <div
          className="otp-group"
          role="group"
          aria-labelledby="verification-code-label"
          dir="ltr"
        >
          {digits.map((digit, index) => (
            <input
              key={`verification-code-${index}`}
              ref={(element) => {
                inputRefs.current[index] = element;
              }}
              className="otp-input"
              type="text"
              inputMode="numeric"
              autoComplete={index === 0 ? 'one-time-code' : 'off'}
              maxLength="1"
              value={digit}
              aria-label={`الرقم ${index + 1} من ${CODE_LENGTH}`}
              onChange={(event) => updateDigit(index, event.target.value)}
              onKeyDown={(event) => handleKeyDown(index, event)}
              onPaste={handlePaste}
            />
          ))}
        </div>
        <small className="field-hint">يمكن لصق الكود كاملًا داخل أي خانة.</small>
      </div>

      <label className="field-group" htmlFor="new-password">
        <span>كلمة المرور الجديدة</span>
        <div className="input-shell">
          <LockKeyhole size={20} strokeWidth={1.8} aria-hidden="true" />
          <input
            id="new-password"
            name="newPassword"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            placeholder="لا تقل عن 8 أحرف"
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

      <label className="field-group" htmlFor="confirm-password">
        <span>تأكيد كلمة المرور</span>
        <div className="input-shell">
          <KeyRound size={20} strokeWidth={1.8} aria-hidden="true" />
          <input
            id="confirm-password"
            name="confirmPassword"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            placeholder="أعد إدخال كلمة المرور الجديدة"
            required
          />
        </div>
      </label>

      <div className="resend-panel">
        <span>
          {secondsLeft > 0
            ? `يمكن إعادة إرسال الكود بعد ${secondsLeft} ثانية`
            : 'لم يصلك الكود؟ يمكنك طلب كود جديد الآن'}
        </span>
        <button type="button" onClick={handleResend} disabled={secondsLeft > 0}>
          <RotateCcw size={17} strokeWidth={1.9} aria-hidden="true" />
          إعادة الإرسال
        </button>
      </div>

      <button className="submit-button" type="submit" disabled={!canSubmit}>
        <KeyRound size={20} strokeWidth={1.9} aria-hidden="true" />
        <span>تعيين كلمة المرور</span>
      </button>
    </form>
  );
}
