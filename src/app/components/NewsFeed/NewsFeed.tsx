'use client';
import clsx from 'clsx';
import Link from 'next/link';
import { NewsItem, Tag } from '../../types';
import { playClick } from '../../utils/sound';
import styles from './NewsFeed.module.scss';

const TAG_CLASS: Record<Tag, string> = {
  AI: styles.tagAI,
  Frontend: styles.tagFrontend,
  'Здоровье': styles.tagHealth,
  'Карьера': styles.tagCareer,
};

interface Props {
  news: NewsItem[];
  weights: Record<Tag, number>;
  onAction: (tag: Tag, delta: number, message: string) => void;
  onHide: (id: string) => void;
  readIds: string[];
  onRead: (id: string) => void;
  likedIds: string[];
  onLike: (id: string) => void;
}

const DELTAS = { read: 0.15, like: 0.3, hide: -0.4 };

export default function NewsFeed({ news, weights, onAction, onHide, readIds, onRead, likedIds, onLike }: Props) {
  const handleRead = (item: NewsItem) => {
    onAction(item.tag, DELTAS.read, `прочитана новость "${item.title}"`);
    onRead(item.id);
  };
  const handleLike = (item: NewsItem) => {
    if (likedIds.includes(item.id)) return;
    playClick();
    onAction(item.tag, DELTAS.like, `лайк новости "${item.title}"`);
    onLike(item.id);
  };
  const handleHide = (item: NewsItem) => {
    onAction(item.tag, DELTAS.hide, `скрыта новость "${item.title}"`);
    onHide(item.id);
  };

  return (
    <ul className={styles.feed}>
      {news.length === 0 && (
        <li className={styles.emptyState}>
          <span className={styles.emptyIcon}>📭</span>
          <p>Все новости скрыты</p>
          <p className={styles.emptyHint}>Нажмите «Сбросить» в правой панели, чтобы вернуть их</p>
        </li>
      )}
      {news.map((item, index) => (
        <li
          key={item.id}
          className={clsx(styles.card, readIds.includes(item.id) && styles.read, styles.fadeIn)}
          style={{ animationDelay: `${index * 40}ms` }}
        >
          <div className={styles.cardHead}>
            <span className={clsx(styles.tag, TAG_CLASS[item.tag])}>{item.tag}</span>
            <span className={styles.badge}>Вес темы: {weights[item.tag].toFixed(1)}</span>
          </div>
          <Link href={`/news/${item.id}`} className={styles.titleLink}>
            <h3 className={styles.title}>{item.title}</h3>
          </Link>
          <p className={styles.desc}>{item.description}</p>
          <div className={styles.meta}>
            <span>{item.source}</span>
            <span>·</span>
            <span>{item.readTime}</span>
          </div>
          <div className={styles.actions}>
            <button className={styles.btn} onClick={() => handleRead(item)} title="+0.15 к весу тега">Читать</button>
            <button className={clsx(styles.btn, styles.like, likedIds.includes(item.id) && styles.liked)} onClick={() => handleLike(item)} title="+0.3 к весу тега" disabled={likedIds.includes(item.id)}>
              {likedIds.includes(item.id) ? '❤️ Нравится' : 'Нравится'}
            </button>
            <button className={clsx(styles.btn, styles.hide)} onClick={() => handleHide(item)} title="-0.4 к весу тега">Скрыть</button>
          </div>
        </li>
      ))}
    </ul>
  );
}