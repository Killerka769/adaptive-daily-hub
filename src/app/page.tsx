'use client';
import { useMemo, useEffect } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Tag, Habit, LogEntry } from './types';
import { NEWS_DATA } from './data/news';
import Calendar from './components/Calendar/Calendar';
import NewsFeed from './components/NewsFeed/NewsFeed';
import TransparencyPanel from './components/TransparencyPanel/TransparencyPanel';
import styles from './page.module.scss';

const INITIAL_WEIGHTS: Record<Tag, number> = {
  AI: 1.0, Frontend: 1.0, 'Здоровье': 1.0, 'Карьера': 1.0,
};

const MIN = 0.1;
const MAX = 3.0;

export default function Home() {
  const [weights, setWeights] = useLocalStorage<Record<Tag, number>>('weights', INITIAL_WEIGHTS);
  const [logs, setLogs] = useLocalStorage<LogEntry[]>('logs', []);
  const [habits, setHabits] = useLocalStorage<Habit[]>('habits', []);
  const [hiddenIds, setHiddenIds] = useLocalStorage<string[]>('hidden', []);
  const [readIds, setReadIds] = useLocalStorage<string[]>('read', []);
  const [likedIds, setLikedIds] = useLocalStorage<string[]>('liked', []);
  const [theme, setTheme] = useLocalStorage<'dark' | 'light'>('theme', 'dark');

  useEffect(() => {
    document.body.classList.toggle('light', theme === 'light');
  }, [theme]);

  const updateWeight = (tag: Tag, delta: number, message: string) => {
    setWeights((prev) => {
      const next = Math.min(MAX, Math.max(MIN, prev[tag] + delta));
      if (next !== prev[tag]) {
        const log: LogEntry = {
          id: `${Date.now()}-${Math.random()}`,
          message: `${delta > 0 ? '+' : ''}${delta.toFixed(2)} к тегу ${tag} — ${message}`,
          timestamp: Date.now(),
        };
        setLogs((prevLogs) => [log, ...prevLogs].slice(0, 5));
      }
      return { ...prev, [tag]: next };
    });
  };

  const reset = () => {
    setWeights(INITIAL_WEIGHTS);
    setLogs([]);
    setHiddenIds([]);
    setReadIds([]);
    setLikedIds([]);
  };

  const visibleNews = useMemo(() => {
    return NEWS_DATA
      .filter((n) => !hiddenIds.includes(n.id))
      .sort((a, b) => weights[b.tag] - weights[a.tag]);
  }, [weights, hiddenIds]);

  return (
    <main className={styles.page}>
      <button className={styles.themeBtn} onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}>
        {theme === 'dark' ? '☀️ Светлая' : '🌙 Тёмная'}
      </button>
      <section className={styles.column}>
        <h2 className={styles.title}>Календарь и привычки</h2>
        <Calendar habits={habits} setHabits={setHabits} onHabitComplete={(h) => updateWeight(h.tag, 0.2, `выполнена привычка "${h.title}"`)} />
      </section>
      <section className={styles.column}>
        <h2 className={styles.title}>Умная лента новостей</h2>
        <NewsFeed
          news={visibleNews}
          weights={weights}
          onAction={updateWeight}
          onHide={(id) => setHiddenIds((prev) => [...prev, id])}
          readIds={readIds}
          onRead={(id) => setReadIds((prev) => [...prev, id])}
          likedIds={likedIds}
          onLike={(id) => setLikedIds((prev) => [...prev, id])}
        />
        <div className={styles.stats}>
          <span>📖 Прочитано: {readIds.length}</span>
          <span>👍 Понравилось: {likedIds.length}</span>
          <span>👁 Скрыто: {hiddenIds.length}</span>
        </div>
      </section>
      <section className={styles.column}>
        <h2 className={styles.title}>Панель прозрачности</h2>
        <TransparencyPanel weights={weights} logs={logs} onReset={reset} />
      </section>
      <div className={styles.savedIndicator}>💾 Все изменения сохранены в localStorage</div>
    </main>
  );
}