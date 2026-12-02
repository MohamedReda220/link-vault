import { Link } from 'react-router-dom';
import AuthButton from '../../components/ui/AuthButton.jsx';
import AuthField from '../../components/ui/AuthField.jsx';
import AuthForm from '../../components/ui/AuthForm.jsx';

export default function Register() {
  return <div className="auth-card">
    <span className="eyebrow">MAKE IT YOURS</span>
    <h2>Create your account</h2>
    <p className="auth-description">Start collecting the links you love.</p>
    <AuthForm initialValues={{ name: '', email: '', password: '' }} onSubmit={(values) => console.log(values)}>
      <AuthField label="Your name" name="name" placeholder="Alex Morgan" autoComplete="name" />
      <AuthField label="Email address" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
      <AuthField label="Password" name="password" type="password" placeholder="Create a password" autoComplete="new-password" />
      <AuthButton>Create account</AuthButton>
    </AuthForm>
    <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
  </div>;
}
