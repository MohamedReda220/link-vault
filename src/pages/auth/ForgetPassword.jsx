import { Link } from 'react-router-dom';
import AuthButton from '../../components/ui/AuthButton.jsx';
import AuthField from '../../components/ui/AuthField.jsx';
import AuthForm from '../../components/ui/AuthForm.jsx';

export default function ForgetPassword() {
  return <div className="auth-card">
    <Link className="back-link" to="/login">← <span>Back to sign in</span></Link>
    <span className="step-icon" aria-hidden="true">✉</span>
    <span className="eyebrow">ACCOUNT RECOVERY</span>
    <h2>Forgot your password?</h2>
    <p className="auth-description">No worries. Enter your email and we’ll help you get back in.</p>
    <AuthForm initialValues={{ email: '' }} onSubmit={(values) => console.log(values)}>
      <AuthField label="Email address" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
      <AuthButton>Send verification code</AuthButton>
    </AuthForm>
    <p className="auth-switch">Already have a code? <Link to="/verify-otp">Verify it here</Link></p>
    <p className="auth-switch">Remembered it? <Link to="/login">Sign in</Link></p>
  </div>;
}
