import { Routes, Route } from "react-router-dom";

import HomePage from "../pages/home/HomePage";
import CategoryPage from "../pages/category/CategoryPage";
import ArticlePage from "../pages/article/ArticlePage";
import NotFoundPage from "../pages/NotFoundPage";
import MainLayout from "../layouts/MainLayout";

export default function AppRouter() {
        return (
            <Routes>
                <Route
                    path="/" element={<MainLayout><HomePage /></MainLayout>}
                />

                <Route
                    path="/:categorySlug/:articleSlug" element={<MainLayout><ArticlePage /></MainLayout>}
                />

                <Route
                    path="/:categoryPage" element={<MainLayout><CategoryPage /></MainLayout>}
                />

                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        );
}
