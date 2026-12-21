// 【デモ→採用候補】Motion版エンジン。motionConfig.ts に貼られた設定どおりに motion で動かすだけ
// motion.devの例の animate() の中身(keyframes+options)を設定に貼るだけで同じ動きが再現される
// data-split=1文字ずつ / WORD_SELECTORS=単語・文字を1つずつ / home-hero__title=マスクリビール
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { animate, inView, stagger } from "motion";
import { motionConfig, type MotionEntry } from "./motionConfig";

// ワード/文字分割アニメの対象。js-split-text(単語を1つずつ出す)の再現対象。
// 英単語は1語ずつ・日本語は1文字ずつ区切る(トークナイザで自動判別)
const WORD_SELECTORS = [
    ".about__text",
    ".about__title",
    ".story__title",
    ".design__title",
    ".skills__title",
    ".skills__use-heading",
    ".skills__do-heading",
    ".skills-can-do__title",
    ".skills-can-do__body",
    ".works__title",
    ".works__subtitle",
    ".works__intro-title",
    ".works__intro-body",
    ".detail__title",
    ".detail__ov-title",
    ".detail__ov-work",
    ".detail__ov-label",
    ".detail__ov-text",
    ".detail__sec-title",
    ".detail__sec-body",
    ".future__sub",
    ".future__step",
    ".contact__title",
    ".contact__subtitle",
    ".contact__body",
    ".contact__note",
    ".contact__topics",
].join(",");

// テキストをトークン(英単語/1文字)に分解してspan.swへ包む。空白と改行は素のまま
// (改行は white-space:pre-line が担当)。英単語は1語で1トークン、日本語は1文字ずつ
function splitTokens(el: HTMLElement) {
    if (el.dataset.splitDone) return;
    el.dataset.splitDone = "1";
    let i = 0;
    const walk = (node: ChildNode) => {
        if (node.nodeType === Node.TEXT_NODE) {
            const frag = document.createDocumentFragment();
            const text = node.textContent ?? "";
            const re = /[A-Za-z]+|\s+|[^\sA-Za-z]/g;
            let m: RegExpExecArray | null;
            while ((m = re.exec(text)) !== null) {
                const tok = m[0];
                if (/^\s+$/.test(tok)) {
                    frag.append(document.createTextNode(tok));
                    continue;
                }
                const s = document.createElement("span");
                s.className = "sw";
                s.style.setProperty("--i", String(i++));
                s.textContent = tok;
                frag.append(s);
            }
            node.parentNode?.replaceChild(frag, node);
        } else if (node.nodeType === Node.ELEMENT_NODE && node.nodeName !== "BR") {
            Array.from(node.childNodes).forEach(walk);
        }
    };
    Array.from(el.childNodes).forEach(walk);
}

// 発火前の隠し状態を作る。keyframesの先頭の値をstyleへ反映する
// (opacity:[0,1]ならopacity:0、y:[28,0]ならtranslateY(28px)で待機させる)
function hideBefore(el: HTMLElement, keyframes: MotionEntry["keyframes"]) {
    const t = el.style;
    if (keyframes.opacity) t.opacity = String(keyframes.opacity[0]);
    const tx = keyframes.x ? `translateX(${keyframes.x[0]}px)` : "";
    const ty = keyframes.y ? `translateY(${keyframes.y[0]}px)` : "";
    const ts = keyframes.scale ? `scale(${keyframes.scale[0]})` : "";
    t.transform = [tx, ty, ts].filter(Boolean).join(" ") || t.transform;
}

// data-split要素の文字を1文字ずつspanに分解する。空白は素のテキストのまま(崩れ防止)
function splitChars(el: HTMLElement) {
    if (el.dataset.splitDone) return;
    el.dataset.splitDone = "1";
    let i = 0;
    const walk = (node: ChildNode) => {
        if (node.nodeType === Node.TEXT_NODE) {
            const frag = document.createDocumentFragment();
            for (const ch of node.textContent ?? "") {
                if (ch === " ") {
                    frag.append(document.createTextNode(" "));
                    continue;
                }
                const s = document.createElement("span");
                s.className = "sc";
                // inlineのままだとtransformが効かない(CSS仕様)のでinline-blockにする
                // (all版CSSの .sc { display: inline-block } と同じ役割)
                s.style.display = "inline-block";
                s.style.opacity = "0";
                s.style.transform = "translateY(14px)";
                s.style.setProperty("--i", String(i++));
                s.textContent = ch;
                frag.append(s);
            }
            node.parentNode?.replaceChild(frag, node);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
            Array.from(node.childNodes).forEach(walk);
        }
    };
    Array.from(el.childNodes).forEach(walk);
}

// data-split(文字分割)の処理。1文字ずつanimate+staggerで下から出す
// (motion.dev Split text languages の動きを有料のsplitTextなしで再現したもの)
function applySplit() {
    const stops: (() => void)[] = [];
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-split]"));
    for (const el of els) {
        splitChars(el);
        const chars = Array.from(el.querySelectorAll<HTMLElement>(".sc"));
        stops.push(
            inView(
                el,
                () => {
                    animate(chars, { opacity: [0, 1], y: [14, 0] } as never, {
                        duration: 0.5,
                        delay: stagger(0.03),
                        ease: [0.22, 1, 0.36, 1],
                    } as never);
                },
                { amount: 0.1 },
            ),
        );
    }
    return stops;
}

// ワード・文字を1つずつ出す(js-split-text再現)。対象をトークン化し、
// 見えたときにanimate+stagger(0.015秒)で1つずつ下から出す
function applyWords() {
    const stops: (() => void)[] = [];
    const els = Array.from(document.querySelectorAll<HTMLElement>(WORD_SELECTORS));
    for (const el of els) {
        splitTokens(el);
        const tokens = Array.from(el.querySelectorAll<HTMLElement>(".sw"));
        stops.push(
            inView(
                el,
                () => {
                    animate(tokens, { opacity: [0, 1], y: [12, 0] } as never, {
                        // I want to...と階段3行はゆっくり目に出す(速すぎると視認できない)
                        duration: el.matches(".future__sub, .future__step") ? 0.7 : 0.35,
                        delay: stagger(el.matches(".future__sub, .future__step") ? 0.05 : 0.015),
                        ease: [0.22, 1, 0.36, 1],
                    } as never);
                },
                { amount: 0.1 },
            ),
        );
    }
    return stops;
}

// heroタイトルのマスクリビール(motion.dev Split text mask revealの再現)。
// 各行(.home-hero__line)をoverflow:hiddenでクリップし、中身をtranslateY(110%)→0へ
// animate+staggerで1行ずつせり上がらせる
function applyMask() {
    const stops: (() => void)[] = [];
    const title = document.querySelector<HTMLElement>(".home-hero__title");
    if (!title) return stops;
    // DOM準備(行のマスク化)は1回だけ。監視登録は毎回行う(StrictModeの二重実行で
    // 1回目の監視が解除された後、2回目で登録し忘れると再読み込み時に出てこなくなる)
    if (!title.dataset.maskDone) {
        title.dataset.maskDone = "1";
        let i = 0;
        title.querySelectorAll<HTMLElement>(".home-hero__line").forEach((line) => {
            const inner = document.createElement("span");
            inner.className = "mask-in";
            inner.style.display = "block";
            inner.style.transform = "translateY(110%)";
            while (line.firstChild) inner.append(line.firstChild);
            line.append(inner);
            line.style.overflow = "hidden";
            // g(下がり文字)のクリップ防止。paddingで下に逃がしmarginで見た目を戻す
            line.style.paddingBottom = "0.12em";
            line.style.marginBottom = "-0.12em";
            line.style.setProperty("--i", String(i++));
        });
    }
    const inners = Array.from(title.querySelectorAll<HTMLElement>(".mask-in"));
    if (!inners.length) return stops;
    stops.push(
        inView(
            title,
            () => {
                animate(inners, { y: ["110%", "0%"] } as never, {
                    duration: 0.7,
                    delay: stagger(0.08),
                    ease: [0.22, 1, 0.36, 1],
                } as never);
            },
            { amount: 0.1 },
        ),
    );
    return stops;
}

// Future/未来のスライド出現。右から滑ってきて、定位置(中央)を20pxほど
// 行き過ぎてからバネのように戻る。透明からじわじわ見える
// (data-slide-springを付けた要素が対象。例: spring slide風の動きを再現)
function applySpring() {
    const stops: (() => void)[] = [];
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-slide-spring]"));
    for (const el of els) {
        el.style.opacity = "0";
        el.style.transform = `translateX(${el.dataset.springDir === "left" ? -40 : 40}px)`;
        stops.push(
            inView(
                el,
                () => {
                    // 右から滑って定位置へ。ベジェのy>1(1.56)が自動で「行き過ぎて
                    // バネで戻る」を作る。times等の特殊オプションは使わない
                    // (公開ビルドでだけ出ない事例を避けるため、実績ある形に統一)
                    animate(el, { x: [el.dataset.springDir === "left" ? -40 : 40, 0], opacity: [0, 1] } as never, {
                        duration: 0.9,
                        ease: [0.34, 1.56, 0.64, 1],
                    } as never);
                },
                { amount: 0.1 },
            ),
        );
    }
    return stops;
}

// 文字リサイズ出現(js-split-text-resize再現)。1文字ずつ0.4倍→等倍へ
// 拡大しながら、0.03秒ずつグラデーション状にずらして出す
function applyResize() {
    const stops: (() => void)[] = [];
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-split-resize]"));
    for (const el of els) {
        splitChars(el);
        const chars = Array.from(el.querySelectorAll<HTMLElement>(".sc"));
        // splitCharsの初期状態(下から出る)をリサイズ用(小さくて透明)へ差し替える
        chars.forEach((c) => {
            c.style.transform = "scale(0.4)";
        });
        // 出現後の波打ち。スマホは2列になって縦の動きが目立ちすぎるので振幅を抑える
        const narrow = window.matchMedia("(max-width: 767px)").matches;
        const amp = narrow ? 2 : 5;
        const waveDur = narrow ? 2.8 : 2.2;
        // 出現後に始める波打ちループ。ページを離んだら止める
        const waves: { stop(): void }[] = [];
        let dead = false;
        stops.push(() => {
            dead = true;
            waves.forEach((w) => w.stop());
        });
        stops.push(
            inView(
                el,
                () => {
                    animate(chars, { scale: [0.4, 1], opacity: [0, 1] } as never, {
                        duration: 0.5,
                        delay: stagger(0.03),
                        ease: [0.22, 1, 0.36, 1],
                    } as never).finished.then(() => {
                        // 出現後もずっと波打たせる(例: Split text resizeの
                        // 「running animation continuous」部分)
                        if (dead) return;
                        waves.push(
                            animate(chars, { y: [0, -amp, 0, amp, 0] } as never, {
                                duration: waveDur,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: stagger(0.11),
                            } as never),
                        );
                    });
                },
                { amount: 0.1 },
            ),
        );
    }
    return stops;
}

// 波うたせて分割出現(js-split-text-wavy再現)。1文字ずつ下から上がって
// 一瞬5px跳ねてから定位置へ。0.03秒ずつずらして波に見せる
function applyWavy() {
    const stops: (() => void)[] = [];
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-split-wavy]"));
    for (const el of els) {
        splitChars(el);
        const chars = Array.from(el.querySelectorAll<HTMLElement>(".sc"));
        // splitCharsの初期状態(下から出る)と同じだが、出現時のkeyframesで波を作る
        // 出現後に始める常時波打ち。ページを離んだら止める
        const waves: { stop(): void }[] = [];
        let dead = false;
        stops.push(() => {
            dead = true;
            waves.forEach((w) => w.stop());
        });
        stops.push(
            inView(
                el,
                () => {
                    // 下から持ち上がって一瞬跳ねてから定位置へ。跳ねはベジェの
                    // y>1が担当(y[14,0]に対し once 超えて戻る)。waveとの二段構成
                    animate(chars, { y: [14, 0], opacity: [0, 1] } as never, {
                        duration: 0.7,
                        delay: stagger(0.03),
                        ease: [0.34, 1.56, 0.64, 1],
                    } as never).finished.then(() => {
                        // 出現後もずっと波打たせる。数値は結びの行の波と同じ
                        // (振幅3px・周期3秒・左から右へ0.15秒ずつずれる)
                        if (dead) return;
                        waves.push(
                            animate(chars, { y: [0, -3, 0, 3, 0] } as never, {
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: stagger(0.15),
                            } as never),
                        );
                    });
                },
                { amount: 0.1 },
            ),
        );
    }
    return stops;
}

// 設定をDOMへ適用して監視を始める。停止用の関数の配列を返す
function applyConfig(config: MotionEntry[]) {
    const stops: (() => void)[] = [];
    for (const entry of config) {
        const els = Array.from(document.querySelectorAll<HTMLElement>(entry.selector));
        // ワード分割対象を含むブロックはブロック出現から除外(その中身は単語アニメに任せる)
        const wordEls = Array.from(document.querySelectorAll<HTMLElement>(WORD_SELECTORS));
        const resizeEls = Array.from(document.querySelectorAll<HTMLElement>("[data-split-resize]"));
        els.filter(
            (el) =>
                !wordEls.some((w) => el.contains(w)) &&
                !resizeEls.some((r) => el.contains(r)),
        ).forEach((el, i) => {
            hideBefore(el, entry.keyframes);
            stops.push(
                inView(
                    el,
                    () => {
                        // motion.devの例そのまま。staggerだけ同じselector内の並び順で足す
                        animate(el, entry.keyframes as never, {
                            ...entry.options,
                            delay: (entry.options.delay ?? 0) + i * (entry.options.stagger ?? 0),
                        } as never);
                    },
                    { amount: 0.1 },
                ),
            );
        });
    }
    return stops;
}

export default function RevealMotion() {
    const pathname = useLocation().pathname;

    // ページが変わるたびに監視し直す(遷移先の要素を取り直す)
    useEffect(() => {
        const stops = applyConfig(motionConfig).concat(
            applySplit(),
            applyWords(),
            applyMask(),
            applySpring(),
            applyResize(),
            applyWavy(),
        );
        return () => stops.forEach((stop) => stop());
    }, [pathname]);

    // Motion版はCSS不要。JSだけで完結する
    return null;
}
