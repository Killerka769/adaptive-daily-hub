import { notFound } from 'next/navigation';
import Link from 'next/link';
import { NEWS_DATA } from '../../data/news';
import CopyButton from './CopyButton';
import styles from './news.module.scss';

export const instant = false;

export default async function NewsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const news = NEWS_DATA.find((n) => n.id === id);
  if (!news) notFound();

  return (
    <main className={styles.page}>
      <Link href="/" className={styles.back}>← Назад к ленте</Link>
      <article className={styles.article}>
        <span className={styles.tag}>{news.tag}</span>
        <h1 className={styles.title}>{news.title}</h1>
        <div className={styles.meta}>
          <span>{news.source}</span>
          <span>·</span>
          <span>{news.readTime}</span>
        </div>
        <p className={styles.body}>{news.description}</p>
        <p className={styles.body}>
          Это демонстрационная страница новости. В реальном приложении здесь был бы полный текст статьи, загруженный с сервера или API.
        </p>
        <CopyButton />
      </article>
    </main>
  );
}