// 6ページ目。Contact。左に見出し+案内文、右に白いフォームカード(カンプどおりの2カラム)
// 送信処理は既存のuseContactForm(EmailJS)をそのまま使う。見た目だけカンプへ寄せる
import { useContactForm } from "../hooks/useContactForm";

function ContactPage() {
    const {
        name,
        email,
        subject,
        message,
        errors,
        isSubmitting,
        submitStatus,
        setName,
        setEmail,
        setSubject,
        setMessage,
        handleSubmit,
    } = useContactForm();

    return (
        <div className="contact-page">
            <div className="container">
                {/* 左=案内列、右=フォームカードの2カラム。崩れはCSS(.contact__grid)が担当 */}
                <div className="contact__grid">
                    <div className="contact__intro">
                        <h1 className="contact__title">Contact</h1>
                        <p className="contact__subtitle">お問い合わせー</p>
                        <p className="contact__catch" data-split-wavy>小さなきっかけから、お気軽に。</p>
                        <p className="contact__body">
                            デザインのこと、何気ないご質問やご感想も、
                            <br />
                            お気軽にお聞かせください。
                        </p>
                        <div className="contact__bar" aria-hidden="true" />
                        <p className="contact__note">
                            メッセージを<span className="contact__accent">確認後</span>、順次お返事いたします。
                            <br />
                            いただいたご連絡には、一つひとつ丁寧に対応いたします。
                        </p>
                        <div className="contact__bar" aria-hidden="true" />
                        <p className="contact__topic-title" data-split-wavy>こんなことをお話しできたら嬉しいです</p>
                        <ul className="contact__topics">
                            <li>・デザインや制作についてのこと</li>
                            <li>・アイデアやイメージの共有</li>
                            <li>・Webサイト・アプリ制作について</li>
                        </ul>
                    </div>

                    {/* 白い角丸カードのフォーム。枠の見た目はCSS(.contact__card)が担当 */}
                    <form className="contact__card" onSubmit={handleSubmit} noValidate>
                        <p className="contact__form-title">お問い合わせフォーム</p>

                        <label className="contact__label" htmlFor="name">
                            お名前
                            <span className="contact__required">必須</span>
                        </label>
                        <input
                            id="name"
                            className="contact__input"
                            type="text"
                            placeholder="例：山田太郎"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            disabled={isSubmitting}
                        />
                        {errors.name && <p className="contact__error">{errors.name}</p>}

                        <label className="contact__label" htmlFor="email">
                            メールアドレス
                            <span className="contact__required">必須</span>
                        </label>
                        <input
                            id="email"
                            className="contact__input"
                            type="email"
                            placeholder="例：example@email.com"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            disabled={isSubmitting}
                        />
                        {errors.email && <p className="contact__error">{errors.email}</p>}

                        <label className="contact__label" htmlFor="subject">
                            件名
                            <span className="contact__required">必須</span>
                        </label>
                        <input
                            id="subject"
                            className="contact__input"
                            type="text"
                            placeholder="例：お問い合わせの件名を入力してください"
                            value={subject}
                            onChange={(event) => setSubject(event.target.value)}
                            disabled={isSubmitting}
                        />
                        {errors.subject && <p className="contact__error">{errors.subject}</p>}

                        <label className="contact__label" htmlFor="message">
                            お問い合わせ内容
                            <span className="contact__required">必須</span>
                        </label>
                        <textarea
                            id="message"
                            className="contact__textarea"
                            rows={5}
                            placeholder="例：お問い合わせ内容を10文字以上でご入力ください"
                            value={message}
                            onChange={(event) => setMessage(event.target.value)}
                            disabled={isSubmitting}
                        />
                        {errors.message && <p className="contact__error">{errors.message}</p>}

                        <button className="contact__submit" type="submit" disabled={isSubmitting}>
                            {isSubmitting ? "送信中..." : "送信する"}
                        </button>

                        {submitStatus === "success" && <p className="contact__done">送信が完了しました。</p>}

                        {submitStatus === "error" && (
                            <p className="contact__error">送信に失敗しました。時間をおいて再度お試しください。</p>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
}

export default ContactPage;
