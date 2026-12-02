import { Link } from 'react-router-dom';
import AuthButton from '../../components/ui/AuthButton.jsx';
import AuthField from '../../components/ui/AuthField.jsx';
import AuthForm from '../../components/ui/AuthForm.jsx';

export default function ResetPassword() {
  return <div className="auth-card">
    <Link className="back-link" to="/verify-otp">← <span>Back to verification</span></Link>
    <span className="step-icon" aria-hidden="true">✦</span>
    <span className="eyebrow">ONE LAST STEP</span>
    <h2>Choose a new password</h2>
    <p className="auth-description">Make it something memorable to you, and hard to guess.</p>
    <AuthForm initialValues={{ password: '', confirmPassword: '' }} onSubmit={(values) => console.log(values)}>
      <AuthField label="New password" name="password" type="password" placeholder="Enter a new password" autoComplete="new-password" />
      <AuthField label="Confirm new password" name="confirmPassword" type="password" placeholder="Enter it once more" autoComplete="new-password" />
      <AuthButton>Reset password</AuthButton>
    </AuthForm>
    <p className="auth-switch"><Link to="/login">Return to sign in</Link></p>
  </div>;
}
