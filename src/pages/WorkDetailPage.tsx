// 詳細ページ(/works/01〜05)。Works一覧の画像タップから飛んでくる1枚
// レイアウトはカンプ共通: 左上=番号+タイトル / 右上=戻る / 左=作品画像・右=制作概要 / 下=工夫・苦労・学びの3セクション
// 05だけ1ページに3作品並ぶので、画像+概要+3セクションを1ブロックにして配列で持つ
import { Link, Navigate, useParams } from "react-router-dom";

// 概要1項目=ラベル+本文。工夫などの1セクション=見出し+本文
type DetailItem = { label: string; text: string };
type DetailSection = { t: string; b: string };

type DetailLink = { label: string; url: string };

type DetailBlock = {
    img: string;
    // PC版+スマホ版の2枚構成にする作品(01)だけ使う。無い作品は1枚だけ
    imgSp?: string;
    // 作品実体へのリンク群。画像の右下に重ねて置く(バナー/メニューなど飛ばない作品は省く)
    links?: DetailLink[];
    // 05の各作品名。01〜04は空文字で非表示
    title: string;
    overview: DetailItem[];
    sections: DetailSection[];
};

type WorkDetail = {
    num: string;
    title: string;
    blocks: DetailBlock[];
};

// 概要の3項目はカンプ共通の並び(制作物/制作目的/ターゲット)
// 本文はカンプから起こした。カンプの確定版と見比べて要確認
const details: Record<string, WorkDetail> = {
    "01": {
        num: "01.",
        title: "SLATE",
        blocks: [
            {
                img: `${import.meta.env.BASE_URL}imager/work01.png`,
                imgSp: `${import.meta.env.BASE_URL}imager/work01_sp.png`,
                title: "",
                links: [
                    // URLはビルド時にGitHub Secrets経由で注入(ローカルは.env/.env.local)。
                    // 空のFigmaはボタンごと非表示(描画側の空チェック済み)
                    { label: "ページを見る", url: String(import.meta.env.VITE_SLATE_SITE_URL ?? "") },
                    { label: "GitHub", url: String(import.meta.env.VITE_SLATE_GITHUB_URL ?? "") },
                    { label: "Figma", url: String(import.meta.env.VITE_SLATE_FIGMA_URL ?? "") },
                ],
                overview: [
                    { label: "制作物", text: "近未来的なIT企業のWebサイト" },
                    { label: "制作目的", text: "企業の印象やサービスへの関心を高め、問い合わせにつなげる" },
                    { label: "ターゲット", text: "サービスに興味を持つ人、問い合わせを検討している企業・利用者" },
                ],
                sections: [
                    {
                        t: "制作時の工夫",
                        b: "近未来らしさを出すため、ダークカラーを基調に、青や水色の光を差し色として使いました。\n光の線や幾何学模様といった細かな装飾を重ね、ファーストビューから会社紹介、問い合わせフォームまで同じ世界観でつながるようにしています。\nデザインだけでなく、ReactとTypeScriptで実際に動くところまで実装しました。",
                    },
                    {
                        t: "制作で苦労した点",
                        b: "頭の中にあるイメージを画面に落とし込む作業が一番の難所でした。\n光の表現や細かな装飾は、こだわるほど調整に時間がかかりました。",
                    },
                    {
                        t: "制作の結果・学び",
                        b: "授業の課題として、これまでの制作の中で最も高い評価をもらえた作品です。\n細部まで作り込む楽しさを実感した一方で、制作時間を見積もりながら進めることの大切さも学びました。",
                    },
                ],
            },
        ],
    },
    "02": {
        num: "02.",
        title: "Portfolio",
        blocks: [
            {
                img: `${import.meta.env.BASE_URL}imager/work02.png`,
                title: "",
                links: [
                    // URLはビルド時にGitHub Secrets経由で注入(ローカルは.env/.env.local)
                    { label: "ページを見る", url: String(import.meta.env.VITE_PORTFOLIO_SITE_URL ?? "") },
                    { label: "GitHub", url: String(import.meta.env.VITE_PORTFOLIO_GITHUB_URL ?? "") },
                    { label: "Figma", url: String(import.meta.env.VITE_PORTFOLIO_FIGMA_URL ?? "") },
                ],
                overview: [
                    { label: "制作物", text: "自己紹介・作品紹介のWebサイト" },
                    { label: "制作目的", text: "自分の人柄や、これまでの制作物を伝える" },
                    { label: "ターゲット", text: "採用担当者、作品に興味を持ってくれる方" },
                ],
                sections: [
                    {
                        t: "制作時の工夫",
                        b: "自分らしさが伝わるよう、親しみやすく柔らかい雰囲気を目指しました。\n色、フォント、余白、レイアウトを整えたうえで、イラストや装飾も加え、見やすさとデザイン性の両立を図っています。",
                    },
                    {
                        t: "制作で苦労した点",
                        b: "親しみやすさを出しつつ、幼い印象にならないようにする点で悩みました。\n色とフォントの組み合わせや細かな装飾を見直し、全体の統一感を整えることに最も時間をかけました。",
                    },
                    {
                        t: "制作の結果・学び",
                        b: "自分らしさと作品の魅力を伝えられるサイトに仕上がりました。\n細部のデザインだけでなく、全体のバランスや情報の整理、見る人の視点で考えることが重要だと学びました。",
                    },
                ],
            },
        ],
    },
    "03": {
        num: "03.",
        title: "コスメ販促バナー",
        blocks: [
            {
                img: `${import.meta.env.BASE_URL}imager/work03.png`,
                title: "",
                overview: [
                    { label: "制作物", text: "化粧品のプロモーションバナー" },
                    { label: "制作目的", text: "商品の魅力を伝え、購入につなげる" },
                    { label: "ターゲット", text: "10〜20代の女性" },
                ],
                sections: [
                    {
                        t: "制作時の工夫",
                        b: "メイク用品らしい、かわいらしく華やかな雰囲気を目指しました。\nピンクやパステルカラーを基調に、桜を加え、キャッチコピーの言葉選びやフォントの見せ方にも気を配っています。\n文字の配置や全体のレイアウトを整え、商品の印象がまっすぐ伝わる仕上がりにしました。",
                    },
                    {
                        t: "制作で苦労した点",
                        b: "商品を引き立てつつ、キャッチコピーや装飾も読みやすく配置することが課題でした。",
                    },
                    {
                        t: "制作の結果・学び",
                        b: "商品のイメージに合わせた色使いと装飾で、バナー全体の雰囲気をつくり込みました。\n文字の下に春の空色を差し色として入れるだけで目線がそちらに向きやすくなりました。",
                    },
                ],
            },
        ],
    },
    "04": {
        num: "04.",
        title: "旅行サイト販促バナー",
        blocks: [
            {
                img: `${import.meta.env.BASE_URL}imager/work04.png`,
                title: "",
                overview: [
                    { label: "制作物", text: "旅行サイト向けプロモーションバナー" },
                    { label: "制作目的", text: "旅行に関する情報や魅力を伝える" },
                    { label: "ターゲット", text: "旅行を検討している人、お得に旅行を楽しみたい人" },
                ],
                sections: [
                    {
                        t: "制作時の工夫",
                        b: "Photoshopで、写真と文字を組み合わせて制作しました。\n文字に太陽の光を当てて奥行きを出し、自然と視線が向かうようにしています。\n「50%引き」は数字の部分だけに背景を敷き、割引率がひと目で伝わるようにしました。\nまた、空の写真と別の画像の境目には、手前に飛行機を配置しました。\n画像同士の継ぎ目をなじませるだけでなく、空へ飛び立つような動きも加わり、バナー全体に立体感が生まれています。",
                    },
                    {
                        t: "制作で苦労した点",
                        b: "「ホテルか飛行機のどちらかを取ると50%引き」という条件を一つの図形に収めながら、割引率もしっかり目立たせる必要がありました。\n文字の大きさや配置が少し変わるだけで全体の印象が変わるため、読みやすさと50%の存在感が両立するまで、バランスの調整を繰り返しました。",
                    },
                    {
                        t: "制作の結果・学び",
                        b: "文字の大きさ、太さ、フォントだけでなく、光や背景、画像の重なりといった要素も、デザインの印象を大きく左右することを学びました。\nこうした要素をうまく使えば、バナーのアクセントになるだけでなく、見る人の視線を自然に誘導できることも実感しました。",
                    },
                ],
            },
        ],
    },
    "05": {
        num: "05.",
        title: "飲食店の販促・告知",
        blocks: [
            {
                img: `${import.meta.env.BASE_URL}imager/work05_1.png`,
                title: "丹波の黒枝豆とビールセット",
                overview: [
                    { label: "制作物", text: "店舗メニュー・販促物" },
                    { label: "制作目的", text: "新しいセットメニューの紹介と、注文につなげる" },
                    { label: "ターゲット", text: "お酒やおつまみを楽しみたい来店客" },
                ],
                sections: [
                    {
                        t: "制作時の工夫",
                        b: "黒枝豆とビールの組合せで、ビールのラベルで「一緒に注文したくなる」見せ方を考えました。\n黒枝豆の写真を丸く切り抜いて「美味しい」「新鮮」を表現し、ビールの画像も美味しそうに加工しています。\n既存の素材に合う色味の素材が見つからなかったため、ゼロから自分で作りました。\nフォントの選定、装飾パーツの制作、全体のレイアウトにまでこだわり、メニューとしての見やすさと、販促物として目を引くかの両立を目指しました。",
                    },
                    {
                        t: "制作で苦労した点",
                        b: "のれんの形や、イメージの通りになるまで何度もやり直しました。\n既存の素材に頼らず、必要なパーツを自分で作ることの難しさを実感しました。",
                    },
                    {
                        t: "制作の効果・学び",
                        b: "実際に店舗のメニューとして採用され、よく注文が入るようになりました。\n商品の魅力をどう見せるか、思わず頼みたくなる仕掛けとは何かを、制作を通して考えるきっかけになりました。",
                    },
                ],
            },
            {
                img: `${import.meta.env.BASE_URL}imager/work05_2.png`,
                title: "ハモの煮付け＋日本酒",
                overview: [
                    { label: "制作物", text: "店舗メニュー・販促物" },
                    { label: "制作目的", text: "ハモの煮付けと日本酒の組み合わせ、季節限定メニューの紹介" },
                    { label: "ターゲット", text: "季節の食材や限定メニューに興味がある来店客" },
                ],
                sections: [
                    {
                        t: "制作時の工夫",
                        b: "和の雰囲気を出すため、背景の和紙模様をゼロから作り、フォントや配置も選び抜きました。\n筆文字風のフォント、文字まわりの装飾といった和のパーツも自作しています。\n徳利とお猪口を際立たせ、冷酒であることを表現して、全体のトーンを整えました。\n徳利のラベルは実際の文字を加工して再現、冷酒グラスは、店で実際に使っているグラスを撮影し、イラスト風に加工して取り入れています。",
                    },
                    {
                        t: "制作で苦労した点",
                        b: "写真の配置の調整です。和の雰囲気を崩さない配置でしたが、思い描いた仕上がりになるまで時間がかかりました。",
                    },
                    {
                        t: "制作の効果・学び",
                        b: "メニューに加えてその日のうちに、複数の注文が入りました。\n和の情緒や季節の風情を落とし込むことで、実際の店舗の雰囲気を伝えることやオリジナル性を担保できることを学びました。",
                    },
                ],
            },
            {
                img: `${import.meta.env.BASE_URL}imager/work05_3.png`,
                title: "営業時間延長のお知らせ",
                overview: [
                    { label: "制作物", text: "SNS配信用/店舗掲示物" },
                    { label: "制作目的", text: "営業時間延長に関する日程の告知" },
                    { label: "ターゲット", text: "店舗の常連客、SNSで営業時間を確認する来店客" },
                ],
                sections: [
                    {
                        t: "制作時の工夫",
                        b: "複数の日程をひと目で伝えるため、カレンダー形式を採用しました。\nSNSの小さな画面でも読めるよう、文字の大きさ、明度、色、余白を調整し、和の雰囲気に合うデザインに仕上げています。",
                    },
                    {
                        t: "制作で苦労した点",
                        b: "日程を強調するために、カレンダー形式と文章形式のどちらを採用したいと考えました。\nところが、日付の記載を何度もやり直す必要が生じ、かえって見にくくなってしまいました。\n見やすさとデザイン性の両立に悩み抜くまで、何度も調整を重ねました。",
                    },
                    {
                        t: "制作の効果・学び",
                        b: "公開した店舗の公式SNSで告知され、常連のお客様から「とても見やすい」との声をいただきました。\n見た目の印象だけでなく、情報を整理して相手に分かりやすく伝えることがデザインの役割と、改めて感じた制作です。\n今後も、伝わりやすさを第一に制作していきます。",
                    },
                ],
            },
        ],
    },
};

function WorkDetailPage() {
    const { id } = useParams<{ id: string }>();
    const data = id ? details[id] : undefined;

    // 存在しない番号は一覧へ返す
    if (!data) {
        return <Navigate to="/works" replace />;
    }

    return (
        // 背景は作品ごとにCSSの--grad-detail-XXで切り替える(detail--01〜05)
        <section className={`detail detail--${id}`}>
            <div className="container">
                {/* 大見出しと戻るを同じ行に並べるヘッダー行。space-betweenで両端に寄せる */}
                <div className="detail__head">
                    <h1 className="detail__title">{data.num}{data.title}</h1>
                    {/* 一覧へ戻る。アイコンサイズ(37×37)はCSS側 */}
                    <Link to="/works" className="detail__back">
                        {/* カンプ指定の Arrow/Caret_Left_SM。左向きの三角(山括弧)をSVGで描く */}
                        <svg className="detail__back-icon" viewBox="0 0 37 37" aria-hidden="true">
                            <path d="M23 8 L14 18.5 L23 29" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        戻る
                    </Link>
                </div>

                {/* 05は3ブロック縦積み。01〜04は1ブロック */}
                {data.blocks.map((block) => (
                    <div key={block.title || data.num} className="detail__block">
                        <div className="detail__main">
                            {/* PC版画像。SP版がある作品(01)は2枚目が隣に並ぶ(間40px・top揃えはCSS側) */}
                            <div className="detail__photos">
                                {/* PC版画像+ボタンを1組のラッパーに。ボタンはPC版画像の右下に重なる */}
                                <div className="detail__photo-wrap">
                                    <img className="detail__photo" src={block.img} alt={block.title || data.title} />
                                    {block.links && (
                                        <div className="detail__links">
                                            {/* URL未設定(envが空)のボタンは表示しない(Figma確定まで非表示) */}
                                            {block.links.filter((link) => link.url).map((link) => (
                                                <a key={link.label} className="detail__link" href={link.url} target="_blank" rel="noopener noreferrer">
                                                    {link.label}
                                                </a>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                {block.imgSp && (
                                    <img className="detail__photo detail__photo--sp" src={block.imgSp} alt={`${block.title || data.title} スマホ版`} />
                                )}
                            </div>
                            <div className="detail__ov">
                                <h3 className="detail__ov-title">制作概要</h3>
                                {/* 05だけ表示する作品名。下線の下・最初の項目(制作物)の上に置く */}
                                {block.title && <h4 className="detail__ov-work">{block.title}</h4>}
                                {block.overview.map((item) => (
                                    <div key={item.label} className="detail__ov-item">
                                        <p className="detail__ov-label">{item.label}</p>
                                        <p className="detail__ov-text">{item.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {block.sections.map((sec) => (
                            <div key={sec.t} className="detail__sec">
                                <h3 className="detail__sec-title">{sec.t}</h3>
                                <p className="detail__sec-body">{sec.b}</p>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </section>
    );
}

export default WorkDetailPage;
