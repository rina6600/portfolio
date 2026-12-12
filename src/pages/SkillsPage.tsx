// SKILLSセクション。WHAT I USE(チケット風カード6枚)とWHAT I CAN DO(2列のテキスト)で構成
// カードは左端と右端の内側に縦の破線が走るチケット風。色はデータ配列から渡す
// カード本文・右欄の本文はユーザー指定の改行を \n で保持し、CSSの white-space: pre-line で再現する
import type { CSSProperties } from "react";

// WHAT I USE の6枚。bg=土台 dash=破線 text=文字色。並びは2列×3行の行優先(Figma→HTML/CSSの順)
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
        en: "AI Integration",
        sub: "Connecting AI and applications.",
        bg: "#d69aa6",
        dash: "#f7d7d9",
        text: "#eef2f5",
        body: "AI APIを活用した機能の実装。\n外部サービスとの連携や\nデータの受け渡しを通して、\nAIを組み込んだ開発に取り組んでいます。",
    },
    {
        en: "Vanilla JS",
        sub: "Adding movement and interaction.",
        bg: "#c2b4d3",
        dash: "#f5f5f7",
        text: "#eef2f5",
        body: "HTML・CSS・JavaScriptを使用。\nWebサイトの構築や動きを実装。\nレスポンシブ対応も含め、\nデザインをWeb上で再現します。",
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
        en: "React / TypeScript",
        sub: "Building modern applications.",
        bg: "#6d7f99",
        dash: "#a0b0c4",
        text: "#eef2f5",
        body: "React.js・TypeScriptを使用。\nコンポーネント設計や画面構成など、\nアプリ制作を通して\nフロントエンド開発を学んでいます。",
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

// WHAT I CAN DO。1行=左列と右列のペア。行ごとに並べるので配列は [左, 右] の2要素
const canDoRows = [
    [
        { en: "Web Design", body: "情報を整理し、見やすく使いやすいWebサイトをデザインします。" },
        { en: "LP Desing", body: "ページの流れや物語を考えながら、\n最後まで楽しめるLPをつくります。" },
    ],
    [
        { en: "UI Design", body: "ボタンやレイアウトなど、\n細かな部分まで使いやすさを考えて設計します。" },
        { en: "Graphic Design", body: "バナーやポスター、メニューなど、\n目的に合わせたビジュアルをつくります。" },
    ],
    [
        { en: "Responsive Design", body: "PCからスマートフォンまで、\n画面に合わせて心地よく見られるデザインを考えます。" },
        { en: "Video Editing", body: "商品の魅力が短い時間でも伝わる、SNS向けの動画を制作します。" },
    ],
];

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

                {/* 6枚のチケット風カード。2列×3行。破線の色はCSS変数で渡す */}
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

                <h3 className="skills__do-heading">WHAT I CAN DO</h3>

                {/* 2列×3行。行の左=Web Design系、行の右=LP Design系。セル内は中央揃え */}
                <div className="skills__can-do">
                    {canDoRows.map((row) =>
                        row.map((item) => (
                            <div key={item.en} className="skills-can-do__item">
                                <p className="skills-can-do__title">{item.en}</p>
                                <p className="skills-can-do__body">{item.body}</p>
                            </div>
                        )),
                    )}
                </div>
            </div>
        </section>
    );
}

export default SkillsPage;
