// Motion版のアニメ設定一覧。motion.dev(https://motion.dev/examples?platform=js)の例をそのまま貼れる形
// 1エントリ=「どの要素を・どんな動きで」の1セット。投げてもらった例は animate() の中身を
// keyframes と options に分けて貼るだけで動く。ここを編集して保存するとViteが自動で再読込する
export type MotionEntry = {
    name: string; // 管理用の名前(自由に付けてよい)
    selector: string; // 対象のCSSセレクタ
    // ↓ motion.devの例の animate(el, {...}) の第2引数の中身をそのまま貼る
    // 例: https://motion.dev/examples にある "fade in" なら { opacity: [0, 1] }
    keyframes: Record<string, (number | string)[]>;
    // ↓ 同じく例のオプション部分。staggerだけ当サイト側の拡張(同じグループ内で順番にずらす秒数)
    options: {
        duration?: number;
        delay?: number; // その要素自身の出だしの遅れ(秒)
        stagger?: number; // 同じselector内の並びを順番にずらす間隔(秒)
        ease?: number[] | string; // 例のまま貼ってよい([0.22, 1, 0.36, 1] や "ease-out" など)
    };
};

export const motionConfig: MotionEntry[] = [
    {
        name: "ページ見出しと導入",
        selector: ".container > *:not([data-split])",
        keyframes: { opacity: [0, 1], y: [28, 0] },
        options: { duration: 0.7, delay: 0, stagger: 0.05, ease: [0.22, 1, 0.36, 1] },
    },
    {
        name: "作品の行",
        selector: ".works__rows > *",
        keyframes: { opacity: [0, 1], y: [28, 0] },
        options: { duration: 0.7, delay: 0, stagger: 0.15, ease: [0.22, 1, 0.36, 1] },
    },
];
