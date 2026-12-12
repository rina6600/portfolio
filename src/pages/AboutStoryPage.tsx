// 2ページ目。AboutセクションとStoryセクションを縦に並べて1枚のページにする
// 中身は各セクション部品(AboutPage.tsx / StoryPage.tsx)が持つ
import AboutPage from "./AboutPage";
import StoryPage from "./StoryPage";

function AboutStoryPage() {
    return (
        <>
            {/* Aboutセクション。ページ最上部に来る */}
            <AboutPage />

            {/* My Storyセクション。Aboutの直後に地続きで並ぶ */}
            <StoryPage />
        </>
    );
}

export default AboutStoryPage;
