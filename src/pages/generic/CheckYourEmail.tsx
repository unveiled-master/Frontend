import { ArrowLeft, MailCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './styles/checkYourEmail.module.css';

type CheckYourEmailProps = {
  email?: string;
};

function CheckYourEmail({ email }: CheckYourEmailProps) {
  return (
    <main className={styles.page}>
      <section className={styles.card} aria-labelledby="check-email-title">
        <div className={styles.icon} aria-hidden="true">
          <MailCheck size={30} strokeWidth={1.8} />
        </div>

        <p className={styles.eyebrow}>Email verification</p>
        <h1 id="check-email-title">Check your email</h1>
        <p className={styles.message}>
          We sent a verification link to
          {email ? <strong className={styles.email}> {email}</strong> : ' your inbox'}.
          {' '}Open the message and follow the link to continue.
        </p>

        <p className={styles.hint}>
          Can’t find the email? Check your spam folder or make sure you entered the
          right address.
        </p>

        <Link className={styles.backLink} to="/login">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to sign in
        </Link>
      </section>
    </main>
  );
}

export default CheckYourEmail;
