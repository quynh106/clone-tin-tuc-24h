
import { Routes, Route } from "react-router-dom";

import HomePage from "../pages/home/HomePage";
import CategoryPage from "../pages/category/CategoryPage";
import ArticlePage from "../pages/article/ArticlePage";
import NotFoundPage from "../pages/NotFoundPage";
import MainLayout from "../layouts/MainLayout";

import ProfilePage from "../pages/account/ProfilePage";
import ArticleListPage from "../pages/account/ArticleListPage";

export default function AppRouter() {
    return (
        <Routes>
            {/* Trang chủ */}
            <Route
                path="/"
                element={
                    <MainLayout>
                        <HomePage />
                    </MainLayout>
                }
            />

            {/* Trang thông tin tài khoản */}
            <Route
                path="/thong-tin-tai-khoan.html"
                element={<ProfilePage />}
            />

            {/* Trang bài viết đã lưu */}
            <Route
                path="/tin-bai-da-luu.html"
                element={<ArticleListPage kind="saved" />}
            />

            {/* Trang bài viết đã xem */}
            <Route
                path="/tin-bai-da-xem.html"
                element={<ArticleListPage kind="viewed" />}
            />

            {/* Trang chi tiết bài viết */}
            <Route
                path="/:categorySlug/:articleSlug"
                element={
                    <MainLayout>
                        <ArticlePage />
                    </MainLayout>
                }
            />

            {/* Trang chuyên mục */}
            <Route
                path="/:categoryPage"
                element={
                    <MainLayout>
                        <CategoryPage />
                    </MainLayout>
                }
            />

            {/* Trang không tìm thấy */}
            <Route
                path="*"
                element={<NotFoundPage />}
            />
        </Routes>
    );
}
