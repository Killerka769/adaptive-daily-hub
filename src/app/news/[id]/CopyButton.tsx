'use client';
import { useState } from 'react';
import styles from './news.module.scss';

export default function CopyButton() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button className={styles.copyBtn} onClick={copy}>
      {copied ? '✅ Скопировано!' : '🔗 Скопировать ссылку'}
    </button>
  );
}