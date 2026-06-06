import styles from "./profile.module.css";

export default function Profile() {
  const profileDetails = [
    { label: "生年月日", value: "1995年5月20日 (31歳)" },
    { label: "出身地", value: "東京都" },
    { label: "血液型", value: "A型" },
    { label: "サイズ", value: "身長 174cm / 体重 63kg" },
    { label: "趣味", value: "レトロゲーム収集、純喫茶巡り、B級映画鑑賞" },
    { label: "特技", value: "コントの脚本作成、即興大喜利、アコースティックギター、映像編集" },
    { label: "所属", value: "フリーランス (お仕事のご依頼はCONTACTよりお願いいたします)" },
  ];

  const history = [
    { year: "2018", event: "大学在学中に学生お笑いサークルでコントグループを結成、活動を開始。" },
    { year: "2020", event: "養成所を卒業後、ピン芸人・コント師として本格的にキャリアをスタート。" },
    { year: "2022", event: "自主制作短編映画にて主演兼脚本を担当（インディーズ映画祭ノミネート）。" },
    { year: "2023", event: "初のソロコントライブ『落下のシミュレーション』を開催（全席ソールドアウト）。" },
    { year: "2024", event: "第2回単独コントライブ『浮遊する日常』を開催。YouTubeでの活動も本格化。" },
    { year: "2025", event: "若手お笑いグランプリにてファイナリスト選出、準決勝進出。" },
    { year: "2026", event: "現在、劇場出演やメディア、ネット動画など多岐にわたるプラットフォームで活動中。" },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.titleSection}>
        <span className={styles.subtitle}>WHO I AM</span>
        <h1 className={styles.title}>PROFILE</h1>
      </div>

      <div className={styles.profileGrid}>
        {/* Visual Column */}
        <div className={styles.visualCol}>
          <div className={styles.imageWrapper}>
            <span className={styles.placeholderImage}>👤</span>
            <div className={styles.imageFrame}></div>
          </div>
          <div className={`${styles.socialBox} glass-panel`}>
            <div style={{ textAlign: "center" }}>
              <span style={{ display: "block", fontSize: "1.2rem", fontWeight: "bold", color: "var(--accent-primary)" }}>15K</span>
              <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>YouTube Sub</span>
            </div>
            <div style={{ borderLeft: "1px solid var(--border-color)" }}></div>
            <div style={{ textAlign: "center" }}>
              <span style={{ display: "block", fontSize: "1.2rem", fontWeight: "bold", color: "var(--accent-secondary)" }}>8K</span>
              <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>X Followers</span>
            </div>
          </div>
        </div>

        {/* Info Column */}
        <div className={styles.infoCol}>
          <div className={styles.nameBlock}>
            <h2 className={styles.jpName}>斎藤 誠之介</h2>
            <div className={styles.enName}>SAITO SEINOSUKE</div>
          </div>

          <div>
            <h3 className={styles.sectionHeader}>BIOGRAPHY</h3>
            <p className={styles.bioText}>
              日常の些細な狂気や、誰もがスルーしてしまうシュールな瞬間をすくい上げ、独自のコント空間に昇華させるピン芸人・パフォーマー。
              構成作家としての視点も持ち、コントの脚本・演出から音響編集、映像制作までマルチに手がける。
              舞台の上だけで完結しない、音楽や映像をミックスした新しいスタイルの演劇的お笑いを目指して活動中。
            </p>
          </div>

          <div>
            <h3 className={styles.sectionHeader}>DETAILS</h3>
            <div className={styles.detailsTable}>
              {profileDetails.map((detail, index) => (
                <div key={index} className={styles.tableRow}>
                  <div className={styles.rowLabel}>{detail.label}</div>
                  <div className={styles.rowValue}>{detail.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className={styles.sectionHeader}>HISTORY</h3>
            <div className={styles.historyList}>
              {history.map((item, index) => (
                <div key={index} className={styles.historyItem}>
                  <div className={styles.historyYear}>{item.year}</div>
                  <div className={styles.historyContent}>{item.event}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
