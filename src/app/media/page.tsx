"use client";

import { useState } from "react";
import styles from "./media.module.css";

interface MediaItem {
  id: string;
  type: "VIDEO" | "PHOTO";
  title: string;
  desc: string;
  placeholderText: string;
  url: string;
}

export default function Media() {
  const [activeTab, setActiveTab] = useState<"ALL" | "VIDEO" | "PHOTO">("ALL");

  const mediaList: MediaItem[] = [
    {
      id: "1",
      type: "VIDEO",
      title: "コント『AIロボットとクレーマー』",
      desc: "近未来の店舗で繰り広げられる、高性能すぎるAIロボットと理不尽なクレーマーの噛み合わない応酬を描くSFシチュエーションコント。",
      placeholderText: "🤖",
      url: "https://youtube.com",
    },
    {
      id: "2",
      type: "VIDEO",
      title: "コント『深夜のファミレスにて』",
      desc: "深夜3時のファミレスを舞台に、どこかズレた店員と謎の常連客の間に流れる奇妙な時間を描いたシュールコント。",
      placeholderText: "🏪",
      url: "https://youtube.com",
    },
    {
      id: "3",
      type: "VIDEO",
      title: "コント『未来の面接試験』",
      desc: "「ユーモア力」が国家資格になった世界で行われる、少し変わった就職面接試験での緊迫のやり取り。",
      placeholderText: "👔",
      url: "https://youtube.com",
    },
    {
      id: "4",
      type: "PHOTO",
      title: "単独ライブ『落下のシミュレーション』舞台写真",
      desc: "2023年開催の第1回単独ライブより、オープニングコントの象徴的なワンシーンを撮影した一枚。",
      placeholderText: "🎭",
      url: "#",
    },
    {
      id: "5",
      type: "PHOTO",
      title: "単独ライブ『浮遊する日常』舞台写真",
      desc: "2024年開催の第2回単独ライブより。映像と舞台のコントラストを活かしたアクトシーン。",
      placeholderText: "💡",
      url: "#",
    },
    {
      id: "6",
      type: "PHOTO",
      title: "お笑いグランプリ 2025 準決勝舞台",
      desc: "準決勝進出時のライブでの熱演シーン。約800人の観客の前でコントを披露した時の記録写真。",
      placeholderText: "🎤",
      url: "#",
    },
  ];

  const filteredMedia = mediaList.filter((item) => {
    if (activeTab === "ALL") return true;
    return item.type === activeTab;
  });

  return (
    <div className={styles.container}>
      <div className={styles.titleSection}>
        <span className={styles.subtitle}>WORKS & ARCHIVES</span>
        <h1 className={styles.title}>MEDIA</h1>
      </div>

      {/* Tabs */}
      <div className={styles.filterContainer}>
        {(["ALL", "VIDEO", "PHOTO"] as const).map((tab) => (
          <button
            key={tab}
            className={`${styles.filterBtn} ${
              activeTab === tab ? styles.filterActive : ""
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === "ALL" && "すべて"}
            {tab === "VIDEO" && "動画 (コント)"}
            {tab === "PHOTO" && "写真"}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className={styles.mediaGrid}>
        {filteredMedia.map((item) => (
          <div key={item.id} className={`${styles.mediaCard} glass-panel`}>
            {/* Visual wrapper */}
            <a
              href={item.url}
              target={item.type === "VIDEO" ? "_blank" : "_self"}
              rel="noopener noreferrer"
              className={styles.visualWrapper}
            >
              {item.type === "VIDEO" && (
                <div className={styles.playIcon}>
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16" style={{ marginLeft: "2px" }}>
                    <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393z" />
                  </svg>
                </div>
              )}
              <span className={styles.imagePlaceholder}>{item.placeholderText}</span>
            </a>

            {/* Content info */}
            <div className={styles.cardBody}>
              <span className={styles.mediaType}>{item.type}</span>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
