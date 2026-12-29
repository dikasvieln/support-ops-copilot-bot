import Head from 'next/head';
import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { AuthLayout, EyeIcon } from '../components/AuthLayout';
import styles from '../components/AuthLayout.module.scss';

type RegisterErrors = {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [notice, setNotice] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: RegisterErrors = {};
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      nextErrors.fullName = 'Enter your full name.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Enter your work email.';
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Create a password.';
    } else if (password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Re-enter your password.';
    } else if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setNotice('');
      return;
    }

    setNotice(
      'Prototype UI only: account registration is not connected to a backend API yet.'
    );
  }

  return (
    <>
      <Head>
        <title>Create account | Support Ops Copilot</title>
        <meta name="description" content="Register for a SupportOps account." />
      </Head>
      <AuthLayout
        title="Create your account"
        subtitle="Register for a SupportOps account."
        footer={
          <>
            Already have an account?{' '}
            <Link className={styles.auth__footerLink} href="/login">
              Sign in
            </Link>
          </>
        }
      >
        <form className={styles.auth__form} onSubmit={handleSubmit} noValidate>
          <div className={styles.auth__field}>
            <label className={styles.auth__label} htmlFor="register-name">
              Full name
            </label>
            <input
              aria-describedby={
                errors.fullName ? 'register-name-error' : undefined
              }
              aria-invalid={Boolean(errors.fullName)}
              autoComplete="name"
              className={`${styles.auth__input} ${
                errors.fullName ? styles['auth__input--error'] : ''
              }`}
              id="register-name"
              name="fullName"
              onChange={(event) => {
                setFullName(event.target.value);
                if (errors.fullName) {
                  setErrors((prev) => ({ ...prev, fullName: undefined }));
                }
              }}
              placeholder="Enter your full name"
              type="text"
              value={fullName}
            />
            {errors.fullName && (
              <p className={styles.auth__fieldError} id="register-name-error">
                {errors.fullName}
              </p>
            )}
          </div>

          <div className={styles.auth__field}>
            <label className={styles.auth__label} htmlFor="register-email">
              Work email
            </label>
            <input
              aria-describedby={
                errors.email ? 'register-email-error' : undefined
              }
              aria-invalid={Boolean(errors.email)}
              autoComplete="email"
              className={`${styles.auth__input} ${
                errors.email ? styles['auth__input--error'] : ''
              }`}
              id="register-email"
              name="email"
              onChange={(event) => {
                setEmail(event.target.value);
                if (errors.email) {
                  setErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
              placeholder="name@company.com"
              type="email"
              value={email}
            />
            {errors.email && (
              <p className={styles.auth__fieldError} id="register-email-error">
                {errors.email}
              </p>
            )}
          </div>

          <div className={styles.auth__field}>
            <label className={styles.auth__label} htmlFor="register-password">
              Password
            </label>
            <div className={styles.auth__inputWrap}>
              <input
                aria-describedby={
                  errors.password ? 'register-password-error' : undefined
                }
                aria-invalid={Boolean(errors.password)}
                autoComplete="new-password"
                className={`${styles.auth__input} ${
                  styles['auth__input--withToggle']
                } ${errors.password ? styles['auth__input--error'] : ''}`}
                id="register-password"
                name="password"
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (errors.password) {
                    setErrors((prev) => ({ ...prev, password: undefined }));
                  }
                }}
                placeholder="Create a password"
                type={showPassword ? 'text' : 'password'}
                value={password}
              />
              <button
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
                className={styles.auth__passwordToggle}
                onClick={() => setShowPassword((prev) => !prev)}
                type="button"
              >
                <EyeIcon visible={showPassword} />
              </button>
            </div>
            {errors.password && (
              <p
                className={styles.auth__fieldError}
                id="register-password-error"
              >
                {errors.password}
              </p>
            )}
          </div>

          <div className={styles.auth__field}>
            <label
              className={styles.auth__label}
              htmlFor="register-confirm-password"
            >
              Confirm password
            </label>
            <div className={styles.auth__inputWrap}>
              <input
                aria-describedby={
                  errors.confirmPassword
                    ? 'register-confirm-password-error'
                    : undefined
                }
                aria-invalid={Boolean(errors.confirmPassword)}
                autoComplete="new-password"
                className={`${styles.auth__input} ${
                  styles['auth__input--withToggle']
                } ${errors.confirmPassword ? styles['auth__input--error'] : ''}`}
                id="register-confirm-password"
                name="confirmPassword"
                onChange={(event) => {
                  setConfirmPassword(event.target.value);
                  if (errors.confirmPassword) {
                    setErrors((prev) => ({
                      ...prev,
                      confirmPassword: undefined,
                    }));
                  }
                }}
                placeholder="Re-enter your password"
                type={showConfirmPassword ? 'text' : 'password'}
                value={confirmPassword}
              />
              <button
                aria-label={
                  showConfirmPassword
                    ? 'Hide confirm password'
                    : 'Show confirm password'
                }
                aria-pressed={showConfirmPassword}
                className={styles.auth__passwordToggle}
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                type="button"
              >
                <EyeIcon visible={showConfirmPassword} />
              </button>
            </div>
            {errors.confirmPassword && (
              <p
                className={styles.auth__fieldError}
                id="register-confirm-password-error"
              >
                {errors.confirmPassword}
              </p>
            )}
          </div>

          {notice && (
            <p className={styles.auth__notice} role="status">
              {notice}
            </p>
          )}

          <button
            className={`c-button c-button--primary ${styles.auth__submit}`}
            type="submit"
          >
            Create account
          </button>
        </form>
      </AuthLayout>
    </>
  );
}

export default RegisterPage;
