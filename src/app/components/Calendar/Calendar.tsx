'use client';
import { useState, useEffect } from 'react';
import clsx from 'clsx';
import { Habit, Tag } from '../../types';
import styles from './Calendar.module.scss';

const TAGS: Tag[] = ['AI', 'Frontend', 'Здоровье', 'Карьера'];
const TAG_CLASS: Record<Tag, string> = {
  AI: styles.tagAI,
  Frontend: styles.tagFrontend,
  'Здоровье': styles.tagHealth,
  'Карьера': styles.tagCareer,
};

interface Props {
  habits: Habit[];
  setHabits: (updater: (prev: Habit[]) => Habit[]) => void;
  onHabitComplete: (habit: Habit) => void;
}

function getWeekDays() {
  const today = new Date();
  const day = today.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  const monday = new Date(today);
  monday.setDate(today.getDate() + diff);
  const days: { label: string; date: number }[] = [];
  const names = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    days.push({ label: names[i], date: d.getDate() });
  }
  return days;
}

export default function Calendar({ habits, setHabits, onHabitComplete }: Props) {
  const [selectedDay, setSelectedDay] = useState(0);
  const [title, setTitle] = useState('');
  const [tag, setTag] = useState<Tag>('AI');
  const [days, setDays] = useState<{ label: string; date: number }[]>([]);

  useEffect(() => {
    setDays(getWeekDays());
  }, []);

  const addHabit = () => {
    if (!title.trim()) return;
    setHabits((prev) => [
      ...prev,
      { id: `${Date.now()}-${Math.random()}`, title: title.trim(), tag, completed: false },
    ]);
    setTitle('');
  };

  const addDemoHabits = () => {
    const demo: Habit[] = [
      { id: `demo-1-${Date.now()}`, title: 'Прочитать статью про AI', tag: 'AI', completed: false },
      { id: `demo-2-${Date.now()}`, title: 'Сделать зарядку', tag: 'Здоровье', completed: false },
      { id: `demo-3-${Date.now()}`, title: 'Выучить новый паттерн React', tag: 'Frontend', completed: false },
      { id: `demo-4-${Date.now()}`, title: 'Обновить резюме', tag: 'Карьера', completed: false },
    ];
    setHabits((prev) => [...prev, ...demo]);
  };

  const toggleHabit = (id: string) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id === id) {
          if (!h.completed) onHabitComplete(h);
          return { ...h, completed: !h.completed };
        }
        return h;
      })
    );
  };

  const removeHabit = (id: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.week}>
        {days.map((d, i) => (
          <button
            key={i}
            className={clsx(styles.day, i === selectedDay && styles.active)}
            onClick={() => setSelectedDay(i)}
          >
            <span className={styles.dayLabel}>{d.label}</span>
            <span className={styles.dayNum}>{d.date}</span>
          </button>
        ))}
      </div>

      <div className={styles.form}>
        <input
          className={styles.input}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Новая привычка..."
          onKeyDown={(e) => e.key === 'Enter' && addHabit()}
        />
        <select className={styles.select} value={tag} onChange={(e) => setTag(e.target.value as Tag)}>
          {TAGS.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <button className={styles.addBtn} onClick={addHabit}>+</button>
        <button className={styles.demoBtn} onClick={addDemoHabits}>Демо</button>
      </div>

      <ul className={styles.list}>
        {habits.length === 0 && (
          <li className={styles.emptyState}>
            <span className={styles.emptyIcon}>🌱</span>
            <p>Привычек пока нет</p>
            <p className={styles.emptyHint}>Добавьте первую или нажмите «Демо»</p>
          </li>
        )}
        {habits.map((h) => (
          <li key={h.id} className={clsx(styles.habit, h.completed && styles.done)}>
            <input type="checkbox" checked={h.completed} onChange={() => toggleHabit(h.id)} />
            <span className={styles.habitTitle}>{h.title}</span>
            <span className={clsx(styles.tag, TAG_CLASS[h.tag])}>{h.tag}</span>
            <button className={styles.del} onClick={() => removeHabit(h.id)}>×</button>
          </li>
        ))}
      </ul>
    </div>
  );
}