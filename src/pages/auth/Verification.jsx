import { Link } from 'react-router-dom';
import AuthButton from '../../components/ui/AuthButton.jsx';
import AuthField from '../../components/ui/AuthField.jsx';
import AuthForm from '../../components/ui/AuthForm.jsx';

export default function Verification() {
  return <div className="auth-card">
    <Link className="back-link" to="/forgot-password">← <span>Change email address</span></Link>
    <span className="step-icon" aria-hidden="true">⌁</span>
    <span className="eyebrow">CHECK YOUR INBOX</span>
    <h2>Enter your verification code</h2>
    <p className="auth-description">We sent a 6-digit code to your email. Enter it below to continue.</p>
    <AuthForm className="otp-form" initialValues={{ code: '' }} onSubmit={(values) => console.log(values)}>
      <AuthField label="Verification code" name="code" inputMode="numeric" maxLength={6} placeholder="· · · · · ·" autoComplete="one-time-code" />
      <AuthButton>Verify code</AuthButton>
    </AuthForm>
    <p className="auth-switch">Code ready? <Link to="/reset-password">Continue to reset password</Link></p>
  </div>;
}
