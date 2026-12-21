// 5ページ目。MinecraftセクションとFutureセクションを縦に並べたページ。
// 各セクションが自分の背景グラデ(CSSの--grad-minecraft / --grad-future)を持つ
// 寸法・フォントはユーザー指定値(2026-12-08)。階段の段差と間隔はCSS(.future__step)が担当
function MinecraftFuturePage() {
    return (
        <>
            {/* Minecraftセクション。中央揃えの導入文のみ(カンプどおり) */}
            <section className="minecraft" id="minecraft">
                <div className="container">
                    <h1 className="minecraft__title">Where Everything Started.</h1>
                    <p className="minecraft__sub">ー 私の原点 ー</p>
                    {/* 本文は1ブロック。改行と空行もカンプどおり */}
                    <p className="minecraft__lead">
                        約2000時間
                        <br />
                        気づけば私は、ずっと「体験」をつくっていました。
                        <br />
                        <br />
                        Minecraft で夢中になっていた建築や街づくりは、
                        <br />
                        今のデザインの原点です。
                    </p>
                </div>
            </section>

            {/* Futureセクション。左にFuture/未来、右に英語小見出し+階段状の3行+結びの1行 */}
            <section className="future" id="future">
                <div className="container">
                    <div className="future__grid">
                        <div className="future__head">
                            <h2 className="future__title" data-slide-spring>Future</h2>
                            <p className="future__kanji" data-slide-spring data-spring-dir="left">未来</p>
                        </div>
                        <div className="future__main">
                            <p className="future__sub">I want to...</p>
                            {/* 階段状に深くなる3行。段差90/120/160px・間隔26pxはCSSが担当 */}
                            <p className="future__step">伝わること。</p>
                            <p className="future__step">使いやすいこと。</p>
                            <p className="future__step">心地よいこと。</p>
                            {/* 結びの1行。Future組枠から54px空けて1行で見せる */}
                            <p className="future__last" data-split-resize>
                                その全部を、
                                <br className="future__last-br" />
                                もっと自然に形にできる人になりたい。
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default MinecraftFuturePage;
