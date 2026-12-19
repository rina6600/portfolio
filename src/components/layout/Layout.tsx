// サイト共通の土台。nav / 各ページをまとめる
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
// ↓Motion版アニメ(このコピー専用の変更)。消したければこのimportと下の<RevealMotion />を外すだけ
import RevealMotion from "../../anim/RevealMotion";
// ↓ページ遷移カーテン(Curtains: Mixed effects再現)
import PageTransition from "../../anim/PageTransition";
import Header from "./Header";

function Layout() {
    const pathname = useLocation().pathname;

    // ページ遷移のたびに表示位置をページ最上部へ戻す
    // (SPAは遷移前のスクロール位置を引き継ぐので、ここで明示的に戻す)
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
    }, [pathname]);

    return (
        <>
            <RevealMotion />
            <PageTransition />
            {/* navの背後のhero風のグラデ帯+丸。homeとMinecraft/FutureはCSS側で非表示になる(自分の背景を持つため) */}
            <div className="top-scenery" aria-hidden="true">
                <span className="top-scenery__grad" />
                <span className="top-scenery__circle top-scenery__circle--mid" />
                <span className="top-scenery__circle top-scenery__circle--big" />
            </div>
            <Header />
            <main>
                <Outlet />
            </main>
        </>
    );
}

export default Layout;
