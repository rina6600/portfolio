// 1ページ目。heroだけの画面。他のセクションはnavの転移先ページに分かれた
import Hero3DCanvas from "../components/hero/Hero3DCanvas";

function HomePage() {
    return (
        <div className="home-page">
            {/* 中丸だけheroの外に置く。home-page基準で配置しnavの裏側まで伸びさせる */}
            <span className="home-hero__circle home-hero__circle--mid" />

            {/* hero。大丸と小丸はhero内に残す(中丸だけ外に出した) */}
            <section className="home-hero">
                {/* 背景の丸図形。大と小はhero基準で配置する */}
                <span className="home-hero__circle home-hero__circle--big" />
                <span className="home-hero__circle home-hero__circle--small" />
                {/* 3Dは従来どおり。位置調整はhero3d.cssが担当 */}
                <Hero3DCanvas />

                <div className="container">
                    <p className="home-hero__eyebrow">Web Designer Portfolio</p>
                    <h1 className="home-hero__title">
                        {/* 1行ずつspanに分解。ズレ(--indent)と行間(--lh)はCSS側で行ごとに制御 */}
                        <span className="home-hero__line">Design</span>
                        <span className="home-hero__line home-hero__line--is">is</span>
                        <span className="home-hero__line home-hero__line--how">how</span>
                        <span className="home-hero__line home-hero__line--people">people</span>
                        <span className="home-hero__line home-hero__line--feel">feel.</span>
                    </h1>
                    {/* br-n: スマホ/iPad幅でのみ効く改行。PCでは1行に戻る */}
                    <p className="home-hero__lead u-narrow">
                        見た目だけではなく、
                        <br className="br-n" />
                        伝わり方や心地よさまで含めて設計する。
                    </p>
                </div>
            </section>
        </div>
    );
}

export default HomePage;
