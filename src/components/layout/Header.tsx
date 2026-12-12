// サイト共通のナビゲーション。6項目を配列で管理してNavLinkで並べる
// Minecraft/Futureページを開いている間だけnav全体の色が替わる。色替えはCSS(body:has(.mc-future))が担当
import { NavLink } from "react-router-dom";

// navの項目。labelが表示名、toが行き先(転移先ページのルート)
const NAV_ITEMS = [
    { label: "Top", to: "/" },
    { label: "About/Story", to: "/about" },
    { label: "Design/Skills", to: "/design" },
    { label: "Works", to: "/works" },
    { label: "Minecraft/Future", to: "/minecraft-future" },
    { label: "Contact", to: "/contact" },
];

function Header() {
    return (
        <header className="header">
            {/* containerで左右の余白を揃え、メニューは右寄せに並べる */}
            <nav className="header__nav container">
                <ul className="header__list">
                    {NAV_ITEMS.map((item) => (
                        <li key={item.label}>
                            {/* 内部遷移はNavLink。aタグだと再読み込みされて状態が消える */}
                            <NavLink to={item.to} className="header__link">
                                {item.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}

export default Header;
