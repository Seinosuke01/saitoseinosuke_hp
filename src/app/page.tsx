import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  const newsList = [
    {
      id: "1",
      date: "2026.06.01",
      tag: "LIVE",
      title: "単独ライブ『無重力のスタンス』開催決定！チケット販売開始",
      desc: "待望の第3回単独ライブが下北沢シアターにて開催決定。新ネタづくしの90分をお届けします。チケット予約はこちらから。",
    },
    {
      id: "2",
      date: "2026.05.20",
      tag: "MEDIA",
      title: "テレビ朝日系『深夜の爆笑アワー』出演のお知らせ",
      desc: "6月15日(月) 23:15〜 放送の『深夜の爆笑アワー』のネタ見せコーナーに出演します。ぜひご覧ください！",
    },
    {
      id: "3",
      date: "2026.05.10",
      tag: "YOUTUBE",
      title: "YouTube公式チャンネルにて新作コント『AIロボットとクレーマー』公開",
      desc: "日常に潜むシュールなシチュエーションをコントに。チャンネル登録と高評価もよろしくお願いします！",
    },
  ];

  const scheduleList = [
    {
      date: "2026.06.15 (月)",
      title: "テレビ朝日『深夜の爆笑アワー』オンエア",
      status: "TV",
      isActive: true,
    },
    {
      date: "2026.06.28 (日)",
      title: "下北沢お笑いフェス 2026 寄席出演",
      status: "LIVE",
      isActive: true,
    },
    {
      date: "2026.07.12 (日)",
      title: "第3回単独ライブ『無重力のスタンス』",
      status: "SOLO LIVE",
      isActive: true,
    },
    {
      date: "2026.07.25 (土)",
      title: "渋谷コントコレクション Vol.45",
      status: "LIVE",
      isActive: false,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <div className={`${styles.heroContent} animate-fade-in`}>
            <span className={styles.heroSubtitle}>Comedian & Performer</span>
            <h1 className={styles.heroTitle}>
              日常に、ちょっとした<br />
              <span className="gradient-text">非日常の笑い</span>を。
            </h1>
            <p className={styles.heroDescription}>
              シュールと王道の狭間を泳ぐ、お笑い芸人・斎藤誠之介の公式ウェブサイト。舞台から映像まで、独自の視点でつむぎだすエンターテインメントをお届けします。
            </p>
            <div className={styles.heroCtas}>
              <Link href="/schedule" className={styles.btnPrimary}>
                スケジュールを見る
              </Link>
              <Link href="/contact" className={styles.btnSecondary}>
                出演オファー
              </Link>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.visualCircle}>
              <div className={styles.visualOverlay}>
                <span className={`${styles.visualText} gradient-text`}>笑</span>
              </div>
              <div className={styles.visualDeco}></div>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className={styles.section} style={{ borderTop: "1px solid var(--border-color)" }}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>LATEST INFO</h2>
          <span className={styles.sectionLink}>ニュース一覧</span>
        </div>
        <div className={styles.newsGrid}>
          {newsList.map((news) => (
            <div key={news.id} className={`${styles.newsCard} glass-panel`}>
              <div className={styles.newsMeta}>
                <span>{news.date}</span>
                <span className={styles.newsTag}>{news.tag}</span>
              </div>
              <h3 className={styles.newsTitle}>{news.title}</h3>
              <p className={styles.newsDesc}>{news.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Schedule Section */}
      <section className={styles.section} style={{ borderTop: "1px solid var(--border-color)", paddingBottom: "120px" }}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>UPCOMING SCHEDULE</h2>
          <Link href="/schedule" className={styles.sectionLink}>
            すべてのスケジュール
          </Link>
        </div>
        <div className={styles.scheduleList}>
          {scheduleList.map((sch, index) => (
            <div key={index} className={`${styles.scheduleItem} glass-panel`}>
              <div className={styles.schDate}>{sch.date}</div>
              <div className={styles.schTitle}>{sch.title}</div>
              <div
                className={`${styles.schStatus} ${
                  sch.isActive ? styles.schStatusActive : ""
                }`}
              >
                {sch.status}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
