import { useEffect, useLayoutEffect, useRef, useState } from "react";
// SKILLSセクション。WHAT I USE(PC=2列グリッド/スマホ=フィルムスライド)とWHAT I CAN DOで構成
// チケット風カードは左端と右端の内側に縦の破線が走る。色はデータ配列から渡す
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";

// WHAT I USE の6枚(PCグリッド用)。bg=土台 dash=破線 text=文字色。
// 並びはユーザー指定の読み順(左列を上から下→右列)・文字は完成資料どおり(2026-12-21)
const tools = [
    {
        en: "Visual Design",
        sub: "Creating visual ideas.",
        bg: "#dce4ea",
        dash: "#6d7f99",
        text: "#4e545c",
        body: "Figma・Illustratorを使用し、\nWebサイトやUI、広告物をデザイン。\n情報整理からレイアウトまで、\n幅広いビジュアル制作に対応。",
    },
    {
        en: "Vanilla JS",
        sub: "Adding movement and interaction.",
        bg: "#c2b4d3",
        dash: "#f5f5f7",
        text: "#f5f5f7",
        body: "HTML・CSS・JavaScriptを使用。\nWebサイトの構築や動きを実装。\nレスポンシブ対応も含め、\nデザインをWeb上で再現します。",
    },
    {
        en: "React / TypeScript",
        sub: "Building modern applications.",
        bg: "#6d7f99",
        dash: "#a0b0c4",
        text: "#f5f5f7",
        body: "React.js・TypeScriptを使用。\nコンポーネント設計や画面構成など、\nアプリ制作を通して\nフロントエンド開発を学んでいます。",
    },
    {
        en: "AI Integration",
        sub: "Connecting AI and applications.",
        bg: "#d69aa6",
        dash: "#f7d7d9",
        text: "#f5f5f7",
        body: "AI APIを活用した機能の実装。\n外部サービスとの連携や\nデータの受け渡しを通して、\nAIを組み込んだ開発に取り組んでます。",
    },
    {
        en: "AI Engineering",
        sub: "Improving workflows with AI.",
        bg: "#a0b0c4",
        dash: "#dce4ea",
        text: "#eef2f5",
        body: "プロンプト・コンテキスト設計を活用。\nAIとの反復的な試行や改善を通して、\n開発の効率化と\nアウトプットの質の向上を目指します。",
    },
    {
        en: "Git / GitHub",
        sub: "Managing code and collaboration.",
        bg: "#f7d7d9",
        dash: "#d69aa6",
        text: "#4e545c",
        body: "Git・GitHubを使用した\nソースコードや変更履歴の管理。\nチーム制作での共有や連携など、\n開発の効率化に活用しています。",
    },
];

// WHAT I USE スマホ用フィルムスライドに出す6枚。順序・文字・色はPCと同じ。
// dash=両端の縦棒の色。カード幅が固定なので改行は常にこの位置で効く
const filmCards = [
    {
        title: "Visual Design",
        tagline: "Creating visual ideas.",
        bg: "#dce4ea",
        text: "#4e545c",
        dash: "#6d7f99",
        lines: ["Figma・Illustratorを使用し、", "WebサイトやUI、広告物をデザイン。", "情報整理からレイアウトまで、", "幅広いビジュアル制作に対応。"],
    },
    {
        title: "Vanilla JS",
        tagline: "Adding movement and interaction.",
        bg: "#c2b4d3",
        text: "#f5f5f7",
        dash: "#f5f5f7",
        lines: ["HTML・CSS・JavaScriptを使用。", "Webサイトの構築や動きを実装。", "レスポンシブ対応も含め、", "デザインをWeb上で再現します。"],
    },
    {
        title: "React / TypeScript",
        tagline: "Building modern applications.",
        bg: "#6d7f99",
        text: "#f5f5f7",
        dash: "#a0b0c4",
        lines: ["React.js・TypeScriptを使用。", "コンポーネント設計や画面構成など、", "アプリ制作を通して", "フロントエンド開発を学んでいます。"],
    },
    {
        title: "AI Integration",
        tagline: "Connecting AI and applications.",
        bg: "#d69aa6",
        text: "#f5f5f7",
        dash: "#f7d7d9",
        lines: ["AI APIを活用した機能の実装。", "外部サービスとの連携や", "データの受け渡しを通して、", "AIを組み込んだ開発に取り組んでます。"],
    },
    {
        title: "AI Engineering",
        tagline: "Improving workflows with AI.",
        bg: "#a0b0c4",
        text: "#eef2f5",
        dash: "#dce4ea",
        lines: ["プロンプト・コンテキスト設計を活用。", "AIとの反復的な試行や改善を通して、", "開発の効率化と", "アウトプットの質の向上を目指します。"],
    },
    {
        title: "Git / GitHub",
        tagline: "Managing code and collaboration.",
        bg: "#f7d7d9",
        text: "#4e545c",
        dash: "#d69aa6",
        lines: ["Git・GitHubを使用した", "ソースコードや変更履歴の管理。", "チーム制作での共有や連携など、", "開発の効率化に活用しています。"],
    },
];

// WHAT I CAN DO。1項目=題名+本文2行(parts)。2行目の前は幅が足りない時だけ
// 改行(br-n)する——PC/iPadで幅があれば1行、無ければその位置で折れる
const canDoItems = [
    { en: "Web Design", parts: ["情報を整理し、見やすく使いやすい", "Webサイトをデザインします。"] },
    { en: "UI Design", parts: ["ボタンやレイアウトなど、", "細かな部分まで使いやすさを考えて設計します。"] },
    { en: "Responsive Design", parts: ["PCからスマートフォンまで、", "画面に合わせて心地よく見られるデザインを考えます。"] },
    { en: "LP Desing", parts: ["ページの流れや物語を考えながら、", "最後まで楽しめるLPをつくります。"] },
    { en: "Graphic Design", parts: ["バナーやポスター、メニューなど、", "目的に合わせたビジュアルをつくります。"] },
    { en: "Video Editing", parts: ["商品の魅力が短い時間でも伝わる、", "SNS向けの動画を制作します。"] },
];

// ---- WHAT I USEのスマホ用フィルムスライド(motion.dev react-gallery-film流) ----
// 真ん中に1枚・左右に1枚ずつカードが見え、左右は斜めに奥へ入る。
// ドラッグ/スワイプで1枚ずつ切り替わるループ。初めは真ん中が01・右が02・左に06
const FILM_W = 272;   // カード幅。CSSの .film-card とセット
const FILM_GAP = 16;  // カード間隔。CSSの .skills-film-track とセット

function SkillsFilm() {
    const boxRef = useRef<HTMLDivElement | null>(null);
    const trackRef = useRef<HTMLDivElement | null>(null);
    // 拡張リスト上の中心位置(小数も可)。実カードは1〜6。先頭=06のクローン・末尾=01のクローン
    const [pos, setPos] = useState(1);
    const posRef = useRef(1);
    const [boxW, setBoxW] = useState(0);
    // 初回の計測が済むまでtransformのtransitionを切る。切らないと
    // 読み込み直後にトラックが端から定位置へ滑り込む(=一周して見える)現象になる
    const [ready, setReady] = useState(false);
    const startX = useRef<number | null>(null);
    const baseOff = useRef(0);
    const [dragX, setDragX] = useState(0);
    const [dragging, setDragging] = useState(false);

    const count = filmCards.length;
    const stepW = FILM_W + FILM_GAP;
    const items = [filmCards[count - 1], ...filmCards, filmCards[0]];

    // 表示幅を測る(中央寄せの計算に使う)。初回はpaint前に測って出遅れを防ぐ
    useLayoutEffect(() => {
        const el = boxRef.current;
        if (!el) return;
        const update = () => setBoxW(el.offsetWidth);
        update();
        setReady(true);
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, []);

    // クローン区間に止まったら音もなく実カードへ置き換える(見た目はループのまま)
    // 「びくっ」防止は2点:
    //  1. transitionendはカード側の回転でもバブリングしてくるので track自体の
    //     transform完了以外は無視する
    //  2. 入れ替えの瞬間はカードのrotateYクラスも付け替わるので、カード側の
    //     transitionもこの一瞬だけ切る(--snapクラス)。切らないと回転がアニメして見える
    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        const onEnd = (e: TransitionEvent) => {
            if (e.target !== track || e.propertyName !== "transform") return;
            const p = posRef.current;
            if (p > 0 && p < count + 1) return;
            const np = p <= 0 ? p + count : p - count;
            const box = boxRef.current;
            if (box) box.classList.add("skills-film--snap");
            track.style.transition = "none";
            track.style.transform = `translateX(${boxW / 2 - (np * (FILM_W + FILM_GAP) + FILM_W / 2)}px)`;
            posRef.current = np;
            setPos(np);
            // 描画が落ち着いてからsnapを解く(以後のスワイプは普通にアニメする)
            requestAnimationFrame(() =>
                requestAnimationFrame(() => {
                    if (box) box.classList.remove("skills-film--snap");
                    track.style.transition = "";
                }),
            );
        };
        track.addEventListener("transitionend", onEnd);
        return () => track.removeEventListener("transitionend", onEnd);
    }, [count, boxW]);

    // 位置vのときのトラックのオフセット。位置vのカードが真ん中に来る値
    const offsetFor = (v: number) => boxW / 2 - (v * stepW + FILM_W / 2);

    // 05のカルーセルと同じつまんで動かす操作。押している間は指/カーソルに追従
    const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
        startX.current = e.clientX;
        baseOff.current = offsetFor(posRef.current);
        setDragging(true);
    };
    const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (startX.current === null) return;
        setDragX(e.clientX - startX.current);
    };
    const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        setDragging(false);
        setDragX(0);
        // 30px以上動かしたら1枚。ループなので端は無い
        let np = posRef.current;
        if (dx <= -30) np += 1;
        else if (dx >= 30) np -= 1;
        posRef.current = np;
        setPos(np);
    };

    const offset = offsetFor(pos) + (dragging ? dragX : 0);

    return (
        <div
            ref={boxRef}
            className="skills-film"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerLeave={onUp}
        >
            <div
                ref={trackRef}
                className="skills-film-track"
                style={{ transform: `translateX(${offset}px)`, transition: !ready || dragging ? "none" : "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)" }}
            >
                {items.map((card, i) => {
                    const k = i - pos;
                    const side = k === 0 ? "film-card--center" : k < 0 ? "film-card--left" : "film-card--right";
                    return (
                        <div
                            key={`${card.title}-${i}`}
                            className={`film-card ${side}`}
                            style={{
                                background: card.bg,
                                color: card.text,
                                "--dash": card.dash,
                            } as CSSProperties}
                        >
                            <p className="film-card__title">{card.title}</p>
                            <p className="film-card__sub">{card.tagline}</p>
                            <p className="film-card__body">{card.lines.join("\n")}</p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function SkillsPage() {
    return (
        <section className="skills" id="skills">
            {/* 背景の丸。上=ピンク 右寄り、下=ラベンダー 左寄り */}
            <span className="skills-circle skills-circle--top" aria-hidden="true"></span>
            <span className="skills-circle skills-circle--bottom" aria-hidden="true"></span>

            <div className="container">
                <h2 className="skills__title">SKILLS</h2>
                <p className="skills__subtitle">— スキル —</p>

                <h3 className="skills__use-heading">WHAT I USE</h3>

                {/* PC用: 6枚のチケット風カードを2列×3行で並べる(スマホでは隠す)。全て正面 */}
                <div className="skills__cards">
                    {tools.map((tool) => (
                        <div
                            key={tool.en}
                            className="skills-card"
                            style={{
                                background: tool.bg,
                                color: tool.text,
                                "--dash": tool.dash,
                            } as CSSProperties}
                        >
                            <p className="skills-card__title">{tool.en}</p>
                            <p className="skills-card__sub">{tool.sub}</p>
                            <p className="skills-card__body">{tool.body}</p>
                        </div>
                    ))}
                </div>

                {/* スマホ用: フィルムスライド。真ん中01・右02・左06で始まるループ */}
                <SkillsFilm />

                <h3 className="skills__do-heading">WHAT I CAN DO</h3>

                {/* 題名+本文2行。2行目の前の改行は幅が足りない時だけ効く(br-n)。
                    PC/iPadは2列・スマホは1列(CSS側) */}
                <div className="skills__can-do">
                    {canDoItems.map((item) => (
                        <div key={item.en} className="skills-can-do__item u-narrow">
                            <p className="skills-can-do__title">{item.en}</p>
                            <p className="skills-can-do__body">
                                {item.parts.map((part, i) => (
                                    <span key={part}>
                                        {i > 0 && <br className="br-n" />}
                                        {part}
                                    </span>
                                ))}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default SkillsPage;
