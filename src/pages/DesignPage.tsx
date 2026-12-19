// My Designセクション。5つの丸ボタンを押すと対応カードが出てくる演出付き
// カード本文はFigmaカンプから起こした
import { useState } from "react";
import type { CSSProperties } from "react";

// 各ボタン/カードの配色。bg=丸と四角 text=文字 shadow=カード影 closeShadow=バツ影
const designs = [
    {
        en: "Information",
        ja: "情報整理",
        bg: "#f7d7d9",
        text: "#4e545c",
        shadow: "#ba9698",
        closeShadow: "#ba9698",
        body: "デザインを考えるとき、まず大切にしているのは情報の整理です。何を先に伝えるべきか、どこで迷いやすいか、どの順番なら自然に理解できるか。見た目を整える前に、相手が無理なく受け取れる流れをつくることを意識しています。",
    },
    {
        en: "Color",
        ja: "色",
        bg: "#6d7f99",
        text: "#f5f5f7",
        shadow: "#303a4a",
        closeShadow: "#2d3b4f",
        body: "色はただ飾るためのものではなく、空気や温度をつくるものだと考えています。落ち着き、やわらかさ、親しみやすさ、少しの遊び心。伝えたい印象に合わせて、全体の静けさを崩さずに色を使うことを大切にしています。",
    },
    {
        en: "Story",
        ja: "物語",
        bg: "#d8dde3",
        text: "#4e545c",
        shadow: "#a0b0c4",
        closeShadow: "#7f8a98",
        body: "どんなに情報が正しくても、並び方や見せ方によって伝わり方は大きく変わります。だからこそ私は、デザインの中に流れや物語をつくることを意識しています。使う人・見る人が自然に入り込めるような順番や構成を大切にしています。",
    },
    {
        en: "User",
        ja: "相手目線",
        bg: "#c2b4d3",
        text: "#4e545c",
        shadow: "#807191",
        closeShadow: "#766a85",
        body: "つくる側の満足だけで終わらず、相手にとって見やすいか、使いやすいかを考えることを大切にしています。どこで迷うか、どこで安心できるか、どんな言葉なら伝わるか。相手の立場に立って考えることが、良いデザインにつながると感じています。",
    },
    {
        en: "Detail",
        ja: "細部",
        bg: "#d69aa6",
        text: "#f5f5f7",
        shadow: "#8c5762",
        closeShadow: "#8d6069",
        body: "余白、文字の見え方、線の細さ、動きの速さ。そうした小さな部分の積み重ねが、全体の印象をつくると考えています。一見目立たないところまで丁寧に整えることで、心地よさや完成度が生まれると感じています。",
    },
];

function DesignPage() {
    // 開いたカードの番号。null=閉じている
    const [active, setActive] = useState<number | null>(null);
    // 出てきたボタンの画面中心座標。カードの出入りの起点に使う
    const [origin, setOrigin] = useState({ x: 0, y: 0 });
    // 閉じるアニメ中のフラグ。閉じ演算の完了後にactiveをnullへ戻す
    const [closing, setClosing] = useState(false);

    const open = (index: number, rect: DOMRect) => {
        setOrigin({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
        setClosing(false);
        setActive(index);
    };

    const close = () => {
        setClosing(true);
        window.setTimeout(() => {
            setActive(null);
            setClosing(false);
        }, 380);
    };

    return (
        <section className="design" id="design">
            {/* 背景の丸。designセクション基準の絶対配置 */}
            <span className="design-circle design-circle--pink" aria-hidden="true"></span>
            <span className="design-circle design-circle--purple" aria-hidden="true"></span>

            <div className="container">
                <h2 className="design__title">My Design</h2>
                <p className="design__subtitle">私が大切にすること ー</p>

                {/* 5つの丸ボタン。ジグザグはCSSのnth-childで上下にずらす */}
                <div className="design__buttons">
                    {designs.map((d, index) => (
                        <button
                            key={d.en}
                            type="button"
                            className="design__circle"
                            style={{
                                background: d.bg,
                                color: d.text,
                                boxShadow: `0 10px 30px ${d.shadow}`,
                            }}
                            onClick={(event) => open(index, event.currentTarget.getBoundingClientRect())}
                        >
                            <span className="design__circle-en">{d.en}</span>
                            <span className="design__circle-ja">{d.ja}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* カード。activeがある間だけ描画。backdropは周囲の不透明部分 */}
            {active !== null && (
                <>
                    <div className={closing ? "design__backdrop design__backdrop--closing" : "design__backdrop"} onClick={close} />

                    <div
                        className={closing ? "design__card design__card--closing" : "design__card"}
                        style={{
                            // カードが出発点(押したボタンの中心)から現れる/戻っていく
                            // 中心は画面中央。ボタン中心との差分をtranslateに足す
                            transform: closing
                                ? `translate(calc(-50% + ${origin.x - window.innerWidth / 2}px), calc(-50% + ${origin.y - window.innerHeight / 2}px)) scale(0.15)`
                                : "translate(-50%, -50%) scale(1)",
                            background: designs[active].bg,
                            color: designs[active].text,
                            boxShadow: `0 24px 60px ${designs[active].shadow}`,
                        } as CSSProperties}
                    >
                        <button type="button" className="design__close" onClick={close} aria-label="閉じる"
                            style={{ color: designs[active].text, textShadow: `0 2px 6px ${designs[active].closeShadow}` }}>
                            ×
                        </button>
                        <p className="design__card-en">{designs[active].en}</p>
                        <p className="design__card-ja">{designs[active].ja}</p>
                        <p className="design__card-body">{designs[active].body}</p>
                    </div>
                </>
            )}
        </section>
    );
}

export default DesignPage;
