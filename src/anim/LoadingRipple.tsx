// 【デモ】ローディング画面(motion.dev Rippleの再現)。
// 初回アクセス時、ページの読み込みが終わるまでグラデ幕の中央で3つの輪が
// 広がり続ける。広がりの駆動はrAF(キーボード環境やWAAPIの有無に左右されず
// 必ず動く方式・all版と同じ方針)。幕のフェードはtransitionで行う
import { useEffect, useRef, useState } from "react";

// 輪1周の秒数。3枚を1/3ずつ遅らせて回す
const RIPPLE_SEC = 1.5;
// 最低でも表示するミリ秒。速すぎると一瞬ちらっと出るだけになるため
const MIN_DISPLAY_MS = 800;
// フェードアウトの秒数
const FADE_SEC = 0.4;

function LoadingRipple() {
    const panel = useRef<HTMLDivElement | null>(null);
    const [hidden, setHidden] = useState(false);

    // 輪3枚を1/3ずつ遅らせて「広がって消える」を無限ループさせる。
    // requestAnimationFrameで毎フレーム再計算する(CSSアニメ不使用)
    useEffect(() => {
        const rings = Array.from(panel.current?.querySelectorAll<HTMLElement>(".loader__ripple-base") ?? []);
        if (rings.length === 0) return;
        let raf = 0;
        const tick = (now: number) => {
            rings.forEach((ring, i) => {
                // 自分の番号ぶん遅らせた進捗。0→1で1周
                const p = (((now / 1000 - (i * RIPPLE_SEC) / 3) % RIPPLE_SEC) + RIPPLE_SEC) % RIPPLE_SEC / RIPPLE_SEC;
                const scale = 0.2 + 1.2 * p;       // 0.2倍→1.4倍へ広がる
                const opacity = 0.9 * (1 - p);     // 広がるほど薄くなる
                ring.style.transform = `scale(${scale.toFixed(3)})`;
                ring.style.opacity = opacity.toFixed(3);
            });
            raf = window.requestAnimationFrame(tick);
        };
        raf = window.requestAnimationFrame(tick);
        return () => window.cancelAnimationFrame(raf);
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
                // フェードはtransitionに任せて、終わったらDOMから外す
                const el = panel.current;
                if (!el) return;
                el.style.transition = `opacity ${FADE_SEC}s ease`;
                el.style.opacity = "0";
                window.setTimeout(() => setHidden(true), FADE_SEC * 1000);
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
            <div className="loader__ripple-wrap">
                <div className="loader__ripple-base" />
                <div className="loader__ripple-base" />
                <div className="loader__ripple-base" />
            </div>
        </div>
    );
}

export default LoadingRipple;
