// My Storyセクション。フィルムのようなネイビー帯の上に経歴カードが並ぶ
// カードの文字内容はFigmaカンプから起こした(要確認)
const stories = [
    // br-s: スマホ幅でのみ効く改行。PCでは1行に戻る
    { tag: "小学", title: "Minecraft", text: <>建築や街づくりに<br className="br-s" />夢中になっていた頃</> },
    { tag: "高校", title: "Webデザイン", text: <>Web制作を中心に、<br className="br-s" />デザインからプログラミングまで<br className="br-s" />幅広く学ぶ。</> },
    { tag: "イベント", title: "Tech Jam", text: <>初めてリーダーに挑戦した<br className="br-s" />チーム制作。</> },
];

function StoryPage() {
    return (
        <section className="story" id="story">
            <div className="container">
                <h2 className="story__title">My Story</h2>
                <p className="story__subtitle">ー 私の物語 ー</p>
            </div>

            {/* 帯はcontainerの外に出して左端まで伸ばす。右はFigma指定の87px余らせる */}
            <div className="story__stage">
                <div className="story__base">
                    <div className="story__cards">
                        {stories.map((s) => (
                            <article key={s.tag} className="story-card">
                                {/* カード上部に19px飛び出すフォルダ風タブ */}
                                <span className="story-card__tab">{s.tag}</span>
                                <h3 className="story-card__title">{s.title}</h3>
                                <p className="story-card__text">{s.text}</p>
                            </article>
                        ))}
                    </div>
                    <article className="story-card story-card--current">
                        <span className="story-card__now">現在</span>
                    </article>
                </div>
            </div>
        </section>
    );
}

export default StoryPage;
