"use client";

import { useState } from "react";
import styles from "./contact.module.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "出演依頼",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API request (1.5 seconds)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Reset form
      setFormData({
        name: "",
        email: "",
        subject: "出演依頼",
        message: "",
      });
    }, 1500);
  };

  return (
    <div className={styles.container}>
      <div className={styles.titleSection}>
        <span className={styles.subtitle}>GET IN TOUCH</span>
        <h1 className={styles.title}>CONTACT</h1>
      </div>

      {!isSuccess ? (
        <div className={`${styles.formWrapper} glass-panel`}>
          <form onSubmit={handleSubmit} className={styles.form}>
            {/* Name */}
            <div className={styles.formGroup}>
              <label htmlFor="name" className={styles.label}>
                お名前 / 貴社名
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="山田 太郎"
                className={styles.input}
              />
            </div>

            {/* Email */}
            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>
                メールアドレス
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="example@email.com"
                className={styles.input}
              />
            </div>

            {/* Subject */}
            <div className={styles.formGroup}>
              <label htmlFor="subject" className={styles.label}>
                ご用件
              </label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className={styles.select}
              >
                <option value="出演依頼">お仕事のご依頼 / 出演オファー</option>
                <option value="チケット予約">ライブチケットお取り置き</option>
                <option value="ファンレター">メッセージ / ファンレター</option>
                <option value="その他">その他のお問い合わせ</option>
              </select>
            </div>

            {/* Message */}
            <div className={styles.formGroup}>
              <label htmlFor="message" className={styles.label}>
                メッセージ本文
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="お問い合わせ内容、または出演依頼の詳細をご記入ください。折り返しご連絡いたします。"
                className={styles.textarea}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={styles.submitBtn}
            >
              {isSubmitting ? "送信中..." : "送信する"}
            </button>
          </form>
        </div>
      ) : (
        <div className={`${styles.successMessage} glass-panel`}>
          <span className={styles.successIcon}>🎉</span>
          <h2 className={styles.successTitle}>SEND COMPLETED</h2>
          <p className={styles.successText}>
            お問い合わせありがとうございます。<br />
            メッセージは正常に送信されました。内容を確認の上、通常2〜3営業日以内にご返信いたします。
          </p>
          <button
            onClick={() => setIsSuccess(false)}
            className={styles.backBtn}
          >
            フォームに戻る
          </button>
        </div>
      )}
    </div>
  );
}
