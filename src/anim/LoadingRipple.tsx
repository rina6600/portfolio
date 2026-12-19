// 【デモ】ローディング画面(motion.dev Rippleの再現=Motion版)。
// 初回アクセス時、ページの読み込みが終わるまでグラデ幕の中央で3つの輪が
// 広がり続ける。all版と同じ見た目をMotionのanimate()のループで再現している
import { useEffect, useRef, useState } from "react";
import { animate } from "motion";

// 輪1周の秒数。3枚を1/3ずつ遅らせて回す
const RIPPLE_SEC = 1.5;
// 最低でも表示するミリ秒。速すぎると一瞬ちらっと出るだけになるため
const MIN_DISPLAY_MS = 800;
// フェードアウトの秒数
const FADE_SEC = 0.4;

function LoadingRipple() {
    const wrap = useRef<HTMLDivElement | null>(null);
    const panel = useRef<HTMLDivElement | null>(null);
    const [hidden, setHidden] = useState(false);

    // 輪3枚を1/3ずつ遅らせて「広がって消える」を無限ループさせる
    useEffect(() => {
        const anims = Array.from(wrap.current?.children ?? []).map((el, i) =>
            animate(el as HTMLElement, { scale: [0.2, 1.4], opacity: [0.9, 0] } as never, {
                duration: RIPPLE_SEC,
                delay: (i * RIPPLE_SEC) / 3,
                repeat: Infinity,
                ease: "ease-out",
            } as never));
        return () => anims.forEach((a) => a.stop());
    }, []);

    // 読み込み完了(+最低表示時間)で幕ごとフェードアウトして消える
    useEffect(() => {
        const start = performance.now();
        let safety: number | undefined;
        let done = false;
        const finish = () => {
            if (done) return;
            done = true;
            if (safety !== undefined) window.clearTimeout(safety);
            const wait = Math.max(0, MIN_DISPLAY_MS - (performance.now() - start));
            window.setTimeout(() => {
                animate(panel.current!, { opacity: [1, 0] } as never, { duration: FADE_SEC } as never)
                    .finished.then(() => setHidden(true));
            }, wait);
        };
        // loadイベントをいつまでも待たないよう、最長4秒で必ず閉じる
        safety = window.setTimeout(finish, 4000);
        if (document.readyState === "complete") {
            finish();
            return;
        }
        window.addEventListener("load", finish, { once: true });
        return () => {
            window.removeEventListener("load", finish);
            if (safety !== undefined) window.clearTimeout(safety);
        };
    }, []);

    if (hidden) return null;
    return (
        <div ref={panel} className="loader" aria-hidden="true">
            <div ref={wrap} className="loader__ripple-wrap">
                <div className="loader__ripple-base" />
                <div className="loader__ripple-base" />
                <div className="loader__ripple-base" />
            </div>
        </div>
    );
}

export default LoadingRipple;
