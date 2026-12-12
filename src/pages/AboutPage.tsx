// Aboutセクションの部品。単独ページではなく、HomePage内に読み込まれて
// heroの直後に地続きで表示される(ファイル名は中身の意味を表すためAboutPageのまま)
// Likesのデータ。starsは星の個数(LPだけ4つ)
const likes = [
    { label: "LP", stars: 4 },
    { label: "UI", stars: 5 },
    { label: "Figma", stars: 5 },
    { label: "ものづくり", stars: 5 },
    { label: "寝ること", stars: 5 },
];


function AboutPage() {
    return (
        <section className="about" id="about">
            {/* Aboutの丸。aboutセクション基準の絶対配置 */}
            <span className="about-circle about-circle--big" aria-hidden="true"></span>
            <span className="about-circle about-circle--small" aria-hidden="true"></span>

            <div className="container">
                {/* 左カラム: タイトル+肩書き+Likesカード */}
                <div className="about__left">
                    <h1 className="about__title">About My</h1>
                    <p className="about__subtitle">自己紹介 ー</p>

                    <div className="about__likes">
                        <h2 className="about__likes-title">Likes</h2>
                        <ul className="about__likes-list">
                            {likes.map((like) => (
                                <li key={like.label} className="about__likes-item">
                                    <span>{like.label}</span>
                                    {/* 星はデータの個数分だけ並べる。keyはindexではなくlabel */}
                                    <span className="about__likes-stars" aria-hidden="true">{"★".repeat(like.stars)}</span>
                                </li>
                            ))}

                            <li className="about__likes-item about__likes-item--minecraft">
                                <span>Minecraft</span>
                                <span className="about__likes-infinity" aria-hidden="true">∞</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* 右カラム: 自己紹介文。基本は流れるテキスト(折り返しは幅任せ)。
                    <br />はFigmaで本当に改行している4か所だけ。文のつながりは半角スペース */}
                <div className="about__body">
                    <p className="about__text">
                        はじめまして。
                        <br />ポートフォリオをご覧いただきありがとうございます。
                    </p>
                    <p className="about__text">Webデザインを学んでいる、芦田莉菜です。</p>
                    <p className="about__text">
                        幼い頃からマインクラフトで建築や街づくりに夢中になり、
                        <br />気づけば2000時間以上ものづくりを楽しんできました。
                        <br />今思えば、この経験がデザインの原点だったのかもしれません。<br /> 現在はWebサイトやLPを中心に制作し、
                        <br />情報整理や使いやすさを大切にしています。 <br />
                        私にとってデザインは、誰かの役に立ち、
                        <br />「見やすい」「使いやすい」と感じてもらえる体験をつくることです。 <br />作品一つひとつにもそんな想いを込めています。
                        <br />ぜひご覧いただけると嬉しいです。
                    </p>
                </div>
            </div>
        </section>
    );
}

export default AboutPage;
