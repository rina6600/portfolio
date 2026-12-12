// ページ構成。カンプのページ区切りに合わせて6ページに分けた
// 1:top / 2:About+Story / 3:Design+Skills / 4:Works / 5:Minecraft+Future / 6:Contact
import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/layout/Layout";
import HomePage from "../pages/HomePage";
import AboutStoryPage from "../pages/AboutStoryPage";
import DesignSkillsPage from "../pages/DesignSkillsPage";
import WorksPage from "../pages/WorksPage";
import MinecraftFuturePage from "../pages/MinecraftFuturePage";
import ContactPage from "../pages/ContactPage";
import WorkDetailPage from "../pages/WorkDetailPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: "about",
                element: <AboutStoryPage />,
            },
            {
                path: "design",
                element: <DesignSkillsPage />,
            },
            {
                path: "works",
                element: <WorksPage />,
            },
            {

                path: "works/:id",
                element: <WorkDetailPage />,
            },
            {
                path: "minecraft-future",
                element: <MinecraftFuturePage />,
            },
            {
                path: "contact",
                element: <ContactPage />,
            },
        ],
    },
]);
