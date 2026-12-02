import { Formik } from 'formik';

export default function AuthForm({ initialValues, onSubmit, children, className = '' }) {
  return (
    <Formik initialValues={initialValues} onSubmit={onSubmit}>
      {({ handleSubmit, handleChange, values }) => (
        <form className={`auth-form ${className}`} onSubmit={handleSubmit} onChange={handleChange}>
          {typeof children === 'function' ? children({ values, handleChange }) : children}
        </form>
      )}
    </Formik>
  );
}
