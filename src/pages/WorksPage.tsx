// 4ページ目。Worksセクション。01〜04は白カード(作品側)と文字列(概要側)が左右交互、05は横長カード+カルーセル
// 01〜04のカード画像タップで /works/01〜04 へ(05のスライドはタップ遷移なし・2026-12-21に削除)
// 画像の枠サイズ・横線の長さはCSS側(.works-card__img / .works__desc-line)で管理する
import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { Link } from "react-router-dom";

// ---- データ ----

// 概要1セット=タイトル+本文+横棒。本文に \n を含むものは二段として間隔を詰める
type WorkItem = { t: string; b: string };

// 01〜04の共通データ
const works = [
    {
        num: "01.",
        title: "SLATE",
        side: "left",
        img: `${import.meta.env.BASE_URL}imager/work01.png`,
        href: "/works/01",
        desc: "問い合わせサイトです",
        items: [
            { t: "Concept - コンセプト -", b: "近未来的な世界観を持つIT企業のWebサイト" },
            { t: "Target - ターゲット -", b: "問い合わせを検討している人や、企業のサービスに関心を持つ利用者" },
            { t: "Problem - 課題 -", b: "問い合わせフォームの課題を、\n企業の印象も伝えられるサイトへ発展させる" },
            { t: "Design - デザイン -", b: "ダークカラー、青・水色のグロー、光の線、近未来感" },
            { t: "Challenge - 苦労 -", b: "イメージを画面で表現すること、\n細かな要素を一つずつ具現化すること" },
            { t: "Result - 結果 -", b: "React・TypeScriptで動作するサイトを制作。\nデザインの授業で最も良い評価を得た" },
            { t: "Reflection - 振り返り -", b: "表現できた達成感、こだわる楽しさ、時間管理の大切さ" },
        ] as WorkItem[],
    },
    {
        num: "02.",
        title: "ポートフォリオ",
        side: "right",
        img: `${import.meta.env.BASE_URL}imager/work02.png`,
        href: "/works/02",
        desc: "今までの制作物や私自身について",
        items: [
            { t: "Concept - コンセプト -", b: "自分らしさや人柄が伝わる、親しみやすく柔らかなサイト" },
            { t: "Target - ターゲット -", b: "採用担当者や作品に関心を持つ人" },
            { t: "Problem - 課題 -", b: "親しみやすさと洗練された印象を両立し、情報を見やすく整理する" },
            { t: "Design - デザイン -", b: "色使い、フォント、余白、レイアウト、イラストや装飾" },
            { t: "Challenge - 苦労 -", b: "色やフォントの組み合わせと、サイト全体の統一感" },
            { t: "Result - 結果 -", b: "自分らしさや作品の魅力を伝えるデザインを構成" },
            { t: "Reflection - 振り返り -", b: "細部と全体のバランス、情報設計、見る人の視点の大切さ" },
        ] as WorkItem[],
    },
    {
        num: "03.",
        title: "化粧品プロモーションバナー",
        side: "left",
        img: `${import.meta.env.BASE_URL}imager/work03.png`,
        href: "/works/03",
        desc: "新商品のリップの紹介バナー",
        items: [
            { t: "Concept - コンセプト -", b: "コスメの魅力を伝え、購入意欲につなげる販促バナー" },
            { t: "Target - ターゲット -", b: "10〜20代後半の女性" },
            { t: "Problem - 課題 -", b: "商品の魅力が伝わり、購入につながるデザインにする" },
            { t: "Design - デザイン -", b: "華やかな色使い、桜やきらめきの装飾、フォントと文字配置" },
            { t: "Challenge - 苦労 -", b: "華やかさと文字の読みやすさを両立すること" },
            { t: "Result - 結果 -", b: "当初イメージしていた、春にみれる桜にも負けないくらい\nかわいく華やかな唇になれるよう促進するデザインを実現" },
            { t: "Reflection - 振り返り -", b: "ターゲットに合わせた色やフォント選びの大切さ" },
        ] as WorkItem[],
    },
    {
        num: "04.",
        title: "旅行プロモーションバナー",
        side: "right",
        img: `${import.meta.env.BASE_URL}imager/work04.png`,
        href: "/works/04",
        desc: "旅行サイト促進バナー",
        items: [
            { t: "Concept - コンセプト -", b: "海外旅行の魅力を伝える販促バナー" },
            { t: "Target - ターゲット -", b: "1海外旅行に関心のある人" },
            { t: "Problem - 課題 -", b: "限られたスペースで旅行の魅力を伝える" },
            { t: "Design - デザイン -", b: "風景写真、太陽の光と文字の組み合わせ、明るく開放的な配色" },
            { t: "Challenge - 苦労 -", b: "写真・文字・装飾のバランス調整" },
            { t: "Result - 結果 -", b: "明るく開放的で、旅行への期待感を伝えるデザインを実現" },
            { t: "Reflection - 振り返り -", b: "限られたスペースで魅力を伝える工夫と、視覚表現の面白さ" },
        ] as WorkItem[],
    },
];

// 05のスライド画像。public/imager/ に置いたパスを渡す。nullの分は「作品画像（仮）」のまま出る
// ※<img>はPDFを表示できないので、必ずPNG(JPG)で書き出したものを置く。public配下は /imager/ から参照
const carouselImgs: (string | null)[] = [
    `${import.meta.env.BASE_URL}imager/work05_1.png`,
    `${import.meta.env.BASE_URL}imager/work05_2.png`,
    `${import.meta.env.BASE_URL}imager/work05_3.png`,
];

// 05の概要。Resultは3行だが幅感は二段と同じなので間隔は二段扱い
const menuItems = [
    { t: "Target - ターゲット -", b: "店舗を訪れるお客様や、SNSを利用する常連のお客様。" },
    { t: "Problem - 課題 -", b: "新メニューや営業時間の情報を、分かりやすく魅力的に\n伝えること。" },
    { t: "Challenge - 苦労 -", b: "作品ごとに異なる雰囲気や目的に合わせ、\n素材やレイアウトを工夫すること。" },
    { t: "Result - 結果 -", b: "実際に店舗で使用され、注文につながったほか、\nSNSの告知画像にも「見やすい」という感想を\nいただきました。" },
    { t: "Reflection - 振り返り -", b: "目的に合わせた表現と、情報を分かりやすく\n伝えることの大切さを学びました。" },
] as WorkItem[];

// ---- 概要1セット(01〜05共通) ----

// 概要1セット。本文に改行があれば二段用の間隔クラスを付ける
function WorksItem({ item }: { item: WorkItem }) {
    return (
        <div className={item.b.includes("\n") ? "works-item works-item--two" : "works-item"}>
            <p className="works-item__title">{item.t}</p>
            <p className="works-item__body">{item.b}</p>
            <span className="works-item__bar" />
        </div>
    );
}

// ---- 05のカルーセル。3枚を横に並べ中央の1枚が大きく浮かび上がる。カーソルでつまんで動かすと切替 ----

function SlideCarousel() {
    // スライド寸法は幅で替える(スマホ=真ん中134x189・両端124x175・幅11 / PC=269・230・幅8)。
    // CSSの .works-slide / .works-slide--center / .works-carousel__track と必ず同じ値を保つ
    const [narrow, setNarrow] = useState(
        () => window.matchMedia("(max-width: 767px)").matches,
    );
    useEffect(() => {
        const mq = window.matchMedia("(max-width: 767px)");
        const upd = () => setNarrow(mq.matches);
        mq.addEventListener("change", upd);
        return () => mq.removeEventListener("change", upd);
    }, []);
    const sideW = narrow ? 124 : 230;
    const centerW = narrow ? 134 : 269;
    const gap = narrow ? 11 : 8;
    // 中央に表示するスライドの番号(整数)。スナップ後の状態
    const [center, setCenter] = useState(1);
    // 表示中の連続位置。トラックパッドで滑らせている間は小数になり、離すと整数に戻る
    const [pos, setPos] = useState(1);
    // スクロール(滑らせ)中フラグ。中はtransitionを切って指に追従させる
    const [scrolling, setScrolling] = useState(false);
    const posRef = useRef(1);
    const wheelTimer = useRef<number | null>(null);
    const boxRef = useRef<HTMLDivElement | null>(null);
    const [boxW, setBoxW] = useState(0);

    // 位置は0〜2の範囲に丸める(スライドは3枚)
    const clamp = (v: number) => Math.min(2, Math.max(0, v));

    // カード左側エリアの幅を測る。中央揃え計算に使う
    useEffect(() => {
        const el = boxRef.current;
        if (!el) return;
        const update = () => setBoxW(el.offsetWidth);
        update();
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, []);

    // トラックパッドの二本指スクロール。deltaX(横滑り)を位置に足し、止まったら一番近い枚へスナップ
    useEffect(() => {
        const el = boxRef.current;
        if (!el) return;
        const onWheel = (e: WheelEvent) => {
            // 横成分が縦成分の1.5倍より大きいときだけカルーセルとして受け取る。
            // 斜めの滑り出しまで横と判定するとページの縦スクロールが止まって引っかかるので上げている
            if (Math.abs(e.deltaX) < Math.abs(e.deltaY) * 1.5) return;
            e.preventDefault();
            setScrolling(true);
            posRef.current = clamp(posRef.current + e.deltaX * 0.01);
            setPos(posRef.current);
            if (wheelTimer.current) window.clearTimeout(wheelTimer.current);
            // 滑らすのを止めて150ms経ったら近くのスライドへスナップ
            wheelTimer.current = window.setTimeout(() => {
                const snapped = Math.round(posRef.current);
                posRef.current = snapped;
                setPos(snapped);
                setCenter(snapped);
                setScrolling(false);
            }, 150);
        };
        el.addEventListener("wheel", onWheel, { passive: false });
        return () => el.removeEventListener("wheel", onWheel);
    }, []);

    // マウスユーザー用の保険。押して引いても動く(押さない操作=上のwheelが本命)
    const startX = useRef<number | null>(null);
    const [dragX, setDragX] = useState(0);
    const [dragging, setDragging] = useState(false);

    const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
        startX.current = e.clientX;
        setDragging(true);
    };
    const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (startX.current === null) return;
        setDragX(e.clientX - startX.current);
    };
    const onPointerUp = () => {
        startX.current = null;
        setDragging(false);
        setDragX((dx) => {
            if (dx < -60) setCenter((c) => clamp(c + 1));
            else if (dx > 60) setCenter((c) => clamp(c - 1));
            return 0;
        });
    };

    // スライド幅。中央=centerW、左右=sideW。CSSの .works-slide--center / .works-slide とセット
    const widthAt = (index: number, c: number) => (index === c ? centerW : sideW);

    // 指定位置(整数も小数も可)のときのトラックのオフセット。前後の整数位置を補間する
    const offsetAt = (value: number) => {
        const floor = Math.floor(value);
        let leftSum = 0;
        for (let i = 0; i < floor; i++) leftSum += widthAt(i, floor) + gap;
        const floorOffset = boxW / 2 - (leftSum + widthAt(floor, floor) / 2);
        if (floor === value || floor >= 2) return floorOffset;
        const nextLeft = leftSum + widthAt(floor, floor) + gap;
        const nextOffset = boxW / 2 - (nextLeft + widthAt(floor + 1, floor + 1) / 2);
        return floorOffset + (nextOffset - floorOffset) * (value - floor);
    };

    // 【デモ】ドラッグ速度でスライドを傾ける(motion.dev Gallery: Tiltの再現)。
    // 既存のドラッグ移動とは独立したリスナーで横速度を測り、トラックへ
    // --tilt(角度)を渡す。速く動かすほど深く傾き、指を離すと0へ戻る
    const tilt = useRef({ cur: 0, active: false, raf: 0 });
    useEffect(() => {
        const box = boxRef.current;
        if (!box) return;
        const s = tilt.current;
        let lastX = 0;
        let lastT = 0;
        // 現在の傾きを画面へ反映(CSS変数経由で各スライドへ伝わる)
        const apply = () => {
            box.style.setProperty("--tilt", `${s.cur.toFixed(2)}deg`);
        };
        const step = () => {
            // 指を離した後は0へ滑らかに戻す。ほぼ0になったらループ終了
            if (!s.active) {
                s.cur += (0 - s.cur) * 0.12;
                apply();
                if (Math.abs(s.cur) < 0.1) {
                    s.cur = 0;
                    apply();
                    return;
                }
            }
            s.raf = requestAnimationFrame(step);
        };
        const down = (e: PointerEvent) => {
            s.active = true;
            lastX = e.clientX;
            lastT = performance.now();
            // ドラッグ中はスライドのtransformトランジションを切る(CSS側)
            box.classList.add("works-carousel--dragging");
            cancelAnimationFrame(s.raf);
            s.raf = requestAnimationFrame(step);
        };
        const move = (e: PointerEvent) => {
            if (!s.active) return;
            const now = performance.now();
            const dt = now - lastT;
            if (dt <= 0) return;
            // 速度(px/フレーム換算)→角度。しっかり動かした時だけ傾く
            const v = ((e.clientX - lastX) / dt) * 16.7;
            const target = Math.max(-12, Math.min(12, v * 0.35));
            s.cur += (target - s.cur) * 0.5;
            apply();
            lastX = e.clientX;
            lastT = now;
        };
        const up = () => {
            s.active = false;
            box.classList.remove("works-carousel--dragging");
        };
        box.addEventListener("pointerdown", down);
        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", up);
        window.addEventListener("pointercancel", up);
        return () => {
            box.removeEventListener("pointerdown", down);
            box.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", up);
            window.removeEventListener("pointercancel", up);
            cancelAnimationFrame(s.raf);
        };
    }, []);

    // 表示はスクロール中=連続位置、通常=スナップ後のcenter。マウスの引き分はdragXを足す
    const shown = scrolling ? pos : center;
    const offset = offsetAt(shown) + dragX;
    const active = Math.round(shown);
    const labels = ["作品画像（仮）①", "作品画像（仮）②", "作品画像（仮）③"];

    return (
        <div
            ref={boxRef}
            className="works-carousel"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
        >
            <div
                className="works-carousel__track"
                style={{ transform: `translateX(${offset}px)`, transition: scrolling || dragging ? "none" : "transform 0.35s ease" }}
            >
                {labels.map((label, index) => (
                    <div
                        key={label}
                        className={
                            index === active
                                ? "works-slide works-slide--center"
                                : index < active
                                    ? "works-slide works-slide--left"
                                    : "works-slide works-slide--right"
                        }
                    >
                        {/* 画像が用意できているスライドは画像で覆う。無い分は仮文字のまま */}
                        {carouselImgs[index] ? (
                            <img className="works-slide__photo" src={carouselImgs[index] ?? undefined} alt={label} />
                        ) : (
                            label
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

// ---- 01〜04の横スライド(スマホ)。ループは無し・端で止まる ----
// 4枚を横一列に並べ、スワイプ/ドラッグで1枚ずつ動く。01の前と04の後は進まない。
// 間隔は27px(次のカードの端が画面に見える)。どの位置でもカードは画面の真ん中に
// 来る(390px画面なら左右59.5空く=最低51以上)。操作は05と同じつまんで動かす式
const LOOP_GAP = 27;

function WorksLoop() {
    const trackRef = useRef<HTMLDivElement | null>(null);
    // 横スライドはスマホ版の組み立て。PCでは普段どおり縦に並べる
    const [narrow, setNarrow] = useState(
        () => window.matchMedia("(max-width: 767px)").matches,
    );

    useEffect(() => {
        const mq = window.matchMedia("(max-width: 767px)");
        const upd = () => setNarrow(mq.matches);
        mq.addEventListener("change", upd);
        return () => mq.removeEventListener("change", upd);
    }, []);

    useEffect(() => {
        if (!narrow) return;
        const track = trackRef.current;
        if (!track) return;
        const box = track.parentElement as HTMLElement;
        const total = track.children.length;
        let index = 0;
        let startX: number | null = null;
        let base = 0;

        // どのカードでも画面の真ん中に来るように止める(行=カード実幅・間隔27)。
        // 390px画面なら左右に59.5空く=最低51以上。次のカードの端も見える
        const step = () => {
            const row = track.children[0] as HTMLElement | undefined;
            return (row?.getBoundingClientRect().width ?? 0) + LOOP_GAP;
        };
        const targetFor = (i: number) => {
            const w = step() - LOOP_GAP;
            return box.clientWidth / 2 - (i * step() + w / 2);
        };
        const apply = (animate: boolean) => {
            track.style.transition = animate
                ? "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)"
                : "none";
            track.style.transform = `translateX(${targetFor(index).toFixed(2)}px)`;
        };
        apply(false);

        // 05のカルーセルと同じつまんで動かす操作。押している間は指/カーソルに追従
        const down = (e: PointerEvent) => {
            startX = e.clientX;
            base = targetFor(index);
            track.style.transition = "none";
        };
        const move = (e: PointerEvent) => {
            if (startX === null) return;
            track.style.transform = `translateX(${(base + (e.clientX - startX)).toFixed(2)}px)`;
        };
        const up = (e: PointerEvent) => {
            if (startX === null) return;
            const dx = e.clientX - startX;
            startX = null;
            // 30px以上動かしたら1枚。端ではそれ以上進めない(元の位置へ戻る)
            if (dx <= -30) index = Math.min(total - 1, index + 1);
            else if (dx >= 30) index = Math.max(0, index - 1);
            apply(true);
        };
        track.addEventListener("pointerdown", down);
        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", up);
        window.addEventListener("pointercancel", up);
        return () => {
            track.removeEventListener("pointerdown", down);
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", up);
            window.removeEventListener("pointercancel", up);
            // PC表示へ戻す時にインラインstyleを消して縦並びに戻す
            track.style.transform = "";
            track.style.transition = "";
        };
    }, [narrow]);

    return (
        <div className="works__loop">
            <div ref={trackRef} className="works__loop-track">
                {works.map((work) => (
                    <div key={work.num} className={`works__row works__row--${work.side}`}>
                        <div className="works__figure">
                            <Link to={work.href} className="works-card">
                                <p className="works-card__num">{work.num}</p>
                                <p className="works-card__title">{work.title}</p>
                                <span className="works-card__bar" />
                                <span className="works-card__img">
                                    <img className="works-card__photo" src={work.img} alt={work.title} />
                                </span>
                            </Link>
                            <p className="works__desc">{work.desc}</p>
                            <span className="works__desc-line" />
                        </div>
                        {/* 概要列(Concept たち)。PC/iPadで表示・スマホではCSSで非表示 */}
                        <div className="works__text">
                            {work.items.map((item) => (
                                <WorksItem key={item.t} item={item} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

// ---- Worksセクション本体 ----

function WorksPage() {
    return (
        <section className="works" id="works">
            {/* 背景の丸4つ。上から C2B4D3/F7D7D9/F7D7D9/C2B4D3 の70% */}
            <span className="works-circle works-circle--1" aria-hidden="true"></span>
            <span className="works-circle works-circle--2" aria-hidden="true"></span>
            <span className="works-circle works-circle--3" aria-hidden="true"></span>
            <span className="works-circle works-circle--4" aria-hidden="true"></span>

            <div className="container">
                <h2 className="works__title">Works</h2>
                <p className="works__subtitle">ー 作品</p>

                {/* 導入文。カンプではタイトル・リードとも左揃え。br-n=幅が足りない時だけ効く改行 */}
                <div className="works__intro u-narrow">
                    <h3 className="works__intro-title">
                        発想をかたちに、<br className="br-n" />
                        表現に広がりを。
                    </h3>
                    <p className="works__intro-body">
                        {"Webデザインからグラフィックまで、\nさまざまなテーマや目的に合わせて制作した作品を"}
                        <br className="br-n" />
                        {"紹介します。\n一つひとつの世界観を大切にしながら、"}
                        <br className="br-n" />
                        {"色・文字・装飾・レイアウトを工夫し、\nアイデアをかたちにしています。"}
                    </p>
                </div>
            </div>

            <div className="works__rows">
                <WorksLoop />

                {/* 05。横長の白カード。左=番号+題名+横棒+スライド+簡単説明+横線の塊、右=文章列。縦中央揃え */}
                <div className="works-wide">
                    <div className="works-wide__left">
                        <p className="works-card__num">05.</p>
                        <Link to="/works/05" className="works-wide__title">飲食店の販促・告知デザイン</Link>
                        <span className="works-wide__bar" />
                        <Link to="/works/05" className="works-wide__slide-link" aria-label="05 飲食店の販促・告知の詳細へ">
                            <SlideCarousel />
                        </Link>
                        <p className="works__desc">バイト先で実際に採用された作品の最新です</p>
                        <span className="works__desc-line" />
                    </div>
                    <div className="works-wide__text">
                        {menuItems.map((item) => (
                            <WorksItem key={item.t} item={item} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default WorksPage;
