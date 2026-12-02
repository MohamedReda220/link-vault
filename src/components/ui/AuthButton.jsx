export default function AuthButton({ children, type = 'submit' }) {
  return <button className="auth-button" type={type}>{children}<span aria-hidden="true">→</span></button>;
}
