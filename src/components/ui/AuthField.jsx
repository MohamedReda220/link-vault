export default function AuthField({ label, name, type = 'text', placeholder, autoComplete, ...inputProps }) {
  const id = `auth-${name}`;
  return (
    <div className="auth-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} name={name} type={type} placeholder={placeholder} autoComplete={autoComplete} {...inputProps} />
    </div>
  );
}
