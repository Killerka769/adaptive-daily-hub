'use client';
import { Tag, LogEntry } from '../../types';
import styles from './TransparencyPanel.module.scss';

const TAGS: Tag[] = ['AI', 'Frontend', 'Здоровье', 'Карьера'];
const TAG_FILL: Record<Tag, string> = {
  AI: styles.fillAI,
  Frontend: styles.fillFrontend,
  'Здоровье': styles.fillHealth,
  'Карьера': styles.fillCareer,
};

interface Props {
  weights: Record<Tag, number>;
  logs: LogEntry[];
  onReset: () => void;
}

const MIN = 0.1;
const MAX = 3.0;

export default function TransparencyPanel({ weights, logs, onReset }: Props) {
  return (
    <div className={styles.wrap}>
      <div className={styles.weights}>
        {TAGS.map((tag) => {
          const value = weights[tag];
          const percent = ((value - MIN) / (MAX - MIN)) * 100;
          return (
            <div key={tag} className={styles.row}>
              <div className={styles.label}>
                <span>{tag}</span>
                <span>{value.toFixed(1)}</span>
              </div>
              <div className={styles.bar}>
                <div className={`${styles.fill} ${TAG_FILL[tag]}`} style={{ width: `${percent}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      <div>
        <h3 className={styles.subtitle}>Последние сигналы</h3>
        <ul className={styles.log}>
          {logs.length === 0 && <li className={styles.logEmpty}>Пока нет сигналов</li>}
          {logs.map((l) => <li key={l.id} className={styles.logItem}>{l.message}</li>)}
        </ul>
      </div>

      <button className={styles.resetBtn} onClick={onReset}>Сбросить адаптацию и вернуть скрытые</button>
    </div>
  );
}