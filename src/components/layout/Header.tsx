// 【デモ】スマホ用ハンバーガーメニュー(Figmaプロトタイプburger-menu準拠)。
// Menu/Close(16px・文字の下に細い帯)で単色#72819cの全画面メニューを開閉する。
// 項目は通常32px・左に28pxの丸マーカー。ホバー/タップすると丸が文字の後ろまで
// 横に広がり・文字が24pxになる。タップ時は0.2秒アニメを流してから画面転移
// (カーテンが被る)。キーボード操作可・Escで閉じるとMenuボタンにフォーカスを戻す
import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

// navの項目。labelが表示名、toが行き先(転移先ページのルート)
const NAV_ITEMS = [
    { label: "Top", to: "/" },
    { label: "About/Story", to: "/about" },
    { label: "Design/Skills", to: "/design" },
    { label: "Works", to: "/works" },
    { label: "Minecraft/Future", to: "/minecraft-future" },
    { label: "Contact", to: "/contact" },
];

// タップアニメを見せる秒数。この間だけ遷移を止めておく
const TAP_ANIM_MS = 200;

function Header() {
    const [open, setOpen] = useState(false);
    // タップ後アニメ再生中の行き先。二重タップの暴発防止も兼ねる
    const [pending, setPending] = useState<string | null>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);
    const navigate = useNavigate();

    // 開いている間は背景ページのスクロールを止める(メニューの下が透けない)
    useEffect(() => {
        if (!open) return;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    // 開いている間だけEscキーで閉じ、ボタンにフォーカスを戻す
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setOpen(false);
                toggleRef.current?.focus();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    // 項目タップ。まず:activeのアニメ(丸が広がる)を0.2秒流し、終わってから
    // 画面転移(カーテンのページ遷移アニメが続いてかかる)
    const go = (to: string) => (e: { preventDefault: () => void }) => {
        e.preventDefault();
        if (pending) return;
        setPending(to);
        window.setTimeout(() => {
            setOpen(false);
            navigate(to);
            setPending(null);
        }, TAP_ANIM_MS);
    };

    return (
        <header className={"header" + (open ? " header--open" : "")}>
            <nav className="header__nav container">
                {/* PC/iPadでは横並びメニュー。スマホでは隠れる */}
                <ul className="header__list">
                    {NAV_ITEMS.map((item) => (
                        <li key={item.label}>
                            <NavLink to={item.to} className="header__link">
                                {item.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
                {/* スマホでのみ見える開閉ボタン。Menu/Closeとも16px・下に細い帯 */}
                <button
                    ref={toggleRef}
                    type="button"
                    className="header__burger"
                    aria-label={open ? "メニューを閉じる" : "メニューを開く"}
                    aria-expanded={open}
                    aria-controls="burger-menu"
                    onClick={() => setOpen((v) => !v)}
                >
                    {open ? "Close" : "Menu"}
                </button>
            </nav>
            {/* 開いた時だけ出る単色の全画面メニュー。項目左の丸がタップで広がる */}
            {open && (
                <div className="header__menu" id="burger-menu">
                    <ul className="header__menu-list">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.label}>
                                <NavLink
                                    to={item.to}
                                    className="header__menu-item"
                                    onClick={go(item.to)}
                                >
                                    <span className="header__menu-dot" aria-hidden="true" />
                                    {item.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </header>
    );
}

export default Header;
