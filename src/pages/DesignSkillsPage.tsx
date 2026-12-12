// 3ページ目。DesignセクションとSkillsセクションを縦に並べて1枚のページにする
// 中身は各セクション部品(DesignPage.tsx / SkillsPage.tsx)が持つ
import DesignPage from "./DesignPage";
import SkillsPage from "./SkillsPage";

function DesignSkillsPage() {
    return (
        <>
            {/* My Designセクション。ページ最上部に来る */}
            <DesignPage />

            {/* SKILLSセクション。Designの直後に地続きで並ぶ */}
            <SkillsPage />
        </>
    );
}

export default DesignSkillsPage;
