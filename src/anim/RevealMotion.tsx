// 【デモ→採用候補】Motion版エンジン。motionConfig.ts に貼られた設定どおりに motion で動かすだけ
// motion.devの例の animate() の中身(keyframes+options)を設定に貼るだけで同じ動きが再現される
// ページ本体は一切触らない。設定のselectorが全ページの共通の並びを拾って全ページ対応
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { animate, inView } from "motion";
import { motionConfig, type MotionEntry } from "./motionConfig";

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

// 設定をDOMへ適用して監視を始める。停止用の関数の配列を返す
function applyConfig(config: MotionEntry[]) {
    const stops: (() => void)[] = [];
    for (const entry of config) {
        const els = Array.from(document.querySelectorAll<HTMLElement>(entry.selector));
        els.forEach((el, i) => {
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
                    { amount: 0.15 },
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
        const stops = applyConfig(motionConfig);
        return () => stops.forEach((stop) => stop());
    }, [pathname]);

    // Motion版はCSS不要。JSだけで完結する
    return null;
}
