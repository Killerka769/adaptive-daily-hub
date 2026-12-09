import styles from './loading.module.scss';

export default function Loading() {
  return (
    <main className={styles.page}>
      <div className={styles.back}></div>
      <article className={styles.article}>
        <div className={styles.skeletonTag}></div>
        <div className={styles.skeletonTitle}></div>
        <div className={styles.skeletonMeta}></div>
        <div className={styles.skeletonLine}></div>
        <div className={styles.skeletonLine}></div>
        <div className={styles.skeletonLineShort}></div>
      </article>
    </main>
  );    
}