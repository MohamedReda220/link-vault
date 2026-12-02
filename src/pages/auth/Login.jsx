import { Link } from 'react-router-dom';
import AuthButton from '../../components/ui/AuthButton.jsx';
import AuthField from '../../components/ui/AuthField.jsx';
import AuthForm from '../../components/ui/AuthForm.jsx';

export default function Login() {
  return <div className="auth-card">
    <span className="eyebrow">WELCOME BACK</span>
    <h2>Sign in to your space</h2>
    <p className="auth-description">Your saved inspiration is just around the corner.</p>
    <AuthForm initialValues={{ email: '', password: '', remember: false }} onSubmit={(values) => console.log(values)}>
      <AuthField label="Email address" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
      <AuthField label="Password" name="password" type="password" placeholder="Enter your password" autoComplete="current-password" />
      <div className="form-options"><label className="check-label"><input type="checkbox" name="remember" /> Remember me</label><Link to="/forgot-password">Forgot password?</Link></div>
      <AuthButton>Sign in</AuthButton>
    </AuthForm>
    <p className="auth-switch">New to Link Vault? <Link to="/register">Create an account</Link></p>
  </div>;
}
