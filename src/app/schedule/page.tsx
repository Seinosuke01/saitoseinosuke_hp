"use client";

import { useState } from "react";
import styles from "./schedule.module.css";

type EventType = "LIVE" | "TV" | "RADIO" | "SOLO LIVE";

interface ScheduleItem {
  id: string;
  date: string;
  time: string;
  type: EventType;
  location: string;
  title: string;
  desc: string;
  hasTicket: boolean;
}

export default function Schedule() {
  const [activeFilter, setActiveFilter] = useState<"ALL" | "LIVE" | "MEDIA">("ALL");

  const schedules: ScheduleItem[] = [
    {
      id: "1",
      date: "2026.06.15 (月)",
      time: "23:15 〜 24:15",
      type: "TV",
      location: "テレビ朝日系列",
      title: "『深夜の爆笑アワー』ネタ見せコーナー出演",
      desc: "地上波テレビ番組でのネタ見せ出演です。新ネタコントを披露します。是非お見逃しなく！",
      hasTicket: false,
    },
    {
      id: "2",
      date: "2026.06.28 (日)",
      time: "開場 13:30 / 開演 14:00",
      type: "LIVE",
      location: "下北沢駅前シアター",
      title: "下北沢お笑いフェス 2026 寄席出演",
      desc: "下北沢で開催されるお笑いフェスティバルの寄席に出演します。数多くの若手芸人が集結します。",
      hasTicket: true,
    },
    {
      id: "3",
      date: "2026.07.12 (日)",
      time: "開場 17:30 / 開演 18:00",
      type: "SOLO LIVE",
      location: "シアター・バビロン",
      title: "第3回単独ライブ『無重力のスタンス』",
      desc: "斎藤誠之介、1年ぶりの単独コントライブ。すべて新ネタで構成される90分。完全書き下ろし作品です。",
      hasTicket: true,
    },
    {
      id: "4",
      date: "2026.07.25 (土)",
      time: "開場 18:30 / 開演 19:00",
      type: "LIVE",
      location: "渋谷ユーロライブ",
      title: "渋谷コントコレクション Vol.45",
      desc: "コント師ばかりが集うプレミアムコントライブ。精鋭たちが集まるイベントにゲスト枠で出演。",
      hasTicket: true,
    },
    {
      id: "5",
      date: "2026.08.05 (水)",
      time: "21:00 〜 22:00",
      type: "RADIO",
      location: "エフエム下北（ネット配信あり）",
      title: "『斎藤誠之介のミッドナイト大喜利』ゲスト出演",
      desc: "地元のコミュニティFMラジオに生放送でゲスト出演。大喜利コーナーやフリートークをお送りします。",
      hasTicket: false,
    },
  ];

  const filteredSchedules = schedules.filter((item) => {
    if (activeFilter === "ALL") return true;
    if (activeFilter === "LIVE") return item.type === "LIVE" || item.type === "SOLO LIVE";
    if (activeFilter === "MEDIA") return item.type === "TV" || item.type === "RADIO";
    return true;
  });

  const getBadgeClass = (type: EventType) => {
    switch (type) {
      case "LIVE":
      case "SOLO LIVE":
        return styles.badgeLive;
      case "TV":
        return styles.badgeTv;
      case "RADIO":
        return styles.badgeRadio;
      default:
        return "";
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.titleSection}>
        <span className={styles.subtitle}>WHEN TO SEE</span>
        <h1 className={styles.title}>SCHEDULE</h1>
      </div>

      {/* Filter Tabs */}
      <div className={styles.filterContainer}>
        {(["ALL", "LIVE", "MEDIA"] as const).map((filter) => (
          <button
            key={filter}
            className={`${styles.filterBtn} ${
              activeFilter === filter ? styles.filterActive : ""
            }`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter === "ALL" && "すべて"}
            {filter === "LIVE" && "お笑いライブ"}
            {filter === "MEDIA" && "TV / ラジオ"}
          </button>
        ))}
      </div>

      {/* Schedules list */}
      <div className={styles.scheduleList}>
        {filteredSchedules.length > 0 ? (
          filteredSchedules.map((item) => (
            <div key={item.id} className={`${styles.scheduleCard} glass-panel`}>
              {/* Date Block */}
              <div className={styles.dateBlock}>
                <span className={styles.dateStr}>{item.date}</span>
                <span className={styles.timeStr}>{item.time}</span>
              </div>

              {/* Info Block */}
              <div className={styles.infoBlock}>
                <div className={styles.badgeAndLocation}>
                  <span className={`${styles.badge} ${getBadgeClass(item.type)}`}>
                    {item.type}
                  </span>
                  <span className={styles.location}>{item.location}</span>
                </div>
                <h3 className={styles.eventTitle}>{item.title}</h3>
                <p className={styles.eventDetails}>{item.desc}</p>
              </div>

              {/* Action Button Block */}
              <div className={styles.actionBlock}>
                {item.hasTicket ? (
                  <button className={styles.reserveBtn}>チケット予約</button>
                ) : (
                  <span className={styles.onAirText}>ON AIR / 放送</span>
                )}
              </div>
            </div>
          ))
        ) : (
          <div style={{ textAlign: "center", padding: "40px", color: "var(--text-muted)" }}>
            該当するスケジュールは現在ございません。
          </div>
        )}
      </div>
    </div>
  );
}
