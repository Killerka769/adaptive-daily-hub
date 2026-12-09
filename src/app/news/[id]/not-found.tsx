import Link from 'next/link';
import styles from './not-found.module.scss';

export default function NotFound() {
  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <span className={styles.icon}>🔍</span>
        <h1 className={styles.title}>Новость не найдена</h1>
        <p className={styles.text}>Возможно, она была скрыта или ссылка неверна.</p>
        <Link href="/" className={styles.back}>← Вернуться на главную</Link>
      </div>
    </main>
  );
}