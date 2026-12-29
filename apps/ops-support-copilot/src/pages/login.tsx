import Head from 'next/head';
import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { AuthLayout, EyeIcon } from '../components/AuthLayout';
import styles from '../components/AuthLayout.module.scss';

type LoginErrors = {
  email?: string;
  password?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [notice, setNotice] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: LoginErrors = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      nextErrors.email = 'Enter your work email.';
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Enter your password.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setNotice('');
      return;
    }

    setNotice(
      'Prototype UI only: authentication is not connected to a backend API yet.'
    );
  }

  function handleForgotPassword() {
    setNotice(
      'Prototype UI only: password reset is not connected to a backend API yet.'
    );
  }

  return (
    <>
      <Head>
        <title>Sign in | Support Ops Copilot</title>
        <meta
          name="description"
          content="Sign in to your SupportOps workspace."
        />
      </Head>
      <AuthLayout
        title="Sign in"
        subtitle="Sign in to your SupportOps workspace."
        footer={
          <>
            New to SupportOps?{' '}
            <Link className={styles.auth__footerLink} href="/register">
              Create an account
            </Link>
          </>
        }
      >
        <form className={styles.auth__form} onSubmit={handleSubmit} noValidate>
          <div className={styles.auth__field}>
            <label className={styles.auth__label} htmlFor="login-email">
              Work email
            </label>
            <input
              aria-describedby={errors.email ? 'login-email-error' : undefined}
              aria-invalid={Boolean(errors.email)}
              autoComplete="email"
              className={`${styles.auth__input} ${
                errors.email ? styles['auth__input--error'] : ''
              }`}
              id="login-email"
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
              <p className={styles.auth__fieldError} id="login-email-error">
                {errors.email}
              </p>
            )}
          </div>

          <div className={styles.auth__field}>
            <div className={styles.auth__labelRow}>
              <label className={styles.auth__label} htmlFor="login-password">
                Password
              </label>
              <button
                className={styles.auth__linkButton}
                onClick={handleForgotPassword}
                type="button"
              >
                Forgot password?
              </button>
            </div>
            <div className={styles.auth__inputWrap}>
              <input
                aria-describedby={
                  errors.password ? 'login-password-error' : undefined
                }
                aria-invalid={Boolean(errors.password)}
                autoComplete="current-password"
                className={`${styles.auth__input} ${
                  styles['auth__input--withToggle']
                } ${errors.password ? styles['auth__input--error'] : ''}`}
                id="login-password"
                name="password"
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (errors.password) {
                    setErrors((prev) => ({ ...prev, password: undefined }));
                  }
                }}
                placeholder="Enter your password"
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
              <p className={styles.auth__fieldError} id="login-password-error">
                {errors.password}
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
            Sign in
          </button>
        </form>
      </AuthLayout>
    </>
  );
}

export default LoginPage;
