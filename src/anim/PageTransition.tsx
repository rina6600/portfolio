// 【デモ】ページ遷移のカーテン(motion.dev Curtains: Mixed effectsの再現=Motion版)。
// 内部リンクを押すと下からカーテンが上がって画面を覆い、遷移後に上へ抜けて次ページを見せる。
// Motion+のuseCurtainsは使わず、無料のanimate()で同じ見た目を再現している。
// 戻る/進む(popstate)は即覆い→すぐ抜ける簡易方式
import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { animate } from "motion";

// 覆いは素早く(クリックからの待ちを短く)・抜けはゆったり。Motionの秒数と
// CSS側の見た目を必ず同じ値に保つ
const COVER = 350;   // 下から覆う秒数(覆い切ってから遷移)
const REVEAL = 550;  // 上へ抜ける秒数

function PageTransition() {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const panel = useRef<HTMLDivElement | null>(null);
    // マウント時のパス。これと今のパスが同じ間は「まだ遷移していない」ので
    // カーテンを出さない(リロード・直接アクセスでいきなり動くのを防ぐ)
    const prevPath = useRef(pathname);

    // 内部リンクのクリックを横取りして「覆う→遷移→抜ける」を実行する
    useEffect(() => {
        // Linkのhrefにはbasename(/portfolio/)が既に含まれる。navigate()は
        // basename基準で解釈するので、このまま渡すと二重付けで404になる。
        // そこで先頭のbasename分だけ剥がしてから渡す
        const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
        const toPath = (href: string) =>
            base && href.startsWith(base + "/") ? href.slice(base.length) : href;
        const onClick = (e: MouseEvent) => {
            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
            const a = (e.target as HTMLElement).closest("a");
            if (!a) return;
            const href = a.getAttribute("href");
            if (!href || a.target === "_blank" || !href.startsWith("/")) return;
            if (href === window.location.pathname) return;
            e.preventDefault();
            // 覆いが始まる前に幕を見えるようにしておく(見えないと待ち時間だけが経つ)
            panel.current!.style.visibility = "visible";
            animate(panel.current!, { y: ["100%", "0%"] } as never, {
                duration: COVER / 1000,
                ease: [0.22, 1, 0.36, 1],
            } as never).finished.then(() => navigate(toPath(href)));
        };
        document.addEventListener("click", onClick, true);
        return () => document.removeEventListener("click", onClick, true);
    }, [navigate]);

    // 遷移が確定したら上へ抜ける。クリック経由以外(popstate等)は即座に全覆いから抜ける
    useEffect(() => {
        const el = panel.current;
        if (!el) return;
        if (prevPath.current === pathname) {
            return;
        }
        prevPath.current = pathname;
        el.style.visibility = "visible";
        animate(el, { y: ["0%", "-100%"] } as never, {
            duration: REVEAL / 1000,
            ease: [0.22, 1, 0.36, 1],
        } as never).finished.then(() => {
            el.style.visibility = "hidden";
            el.style.transform = "translateY(100%)";
        });
    }, [pathname]);

    return (
        <div ref={panel} style={{ transform: "translateY(100%)" }} className="pt" aria-hidden="true" />
    );
}

export default PageTransition;
