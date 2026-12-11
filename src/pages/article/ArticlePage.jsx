
import { useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { parseArticleUrl } from "../../utils/parseArticleUrl";
import { useArticle } from "../../hooks/useArticle";
import { getCategoryById } from "../../config/categories";

import Loading from "../../components/common/Loading";
import ErrorBox from "../../components/common/ErrorBox";

import { selectCurrentUser } from "../../store/authSlice";
import { addViewed } from "../../store/viewedSlice";

import ArticleHeader from "./components/ArticleHeader";
import ArticleBody from "./components/ArticleBody";
import RelatedNews from "./components/RelatedNews";
import ArticleSidebar from "./components/ArticleSidebar";
import ArticleBottom from "./components/ArticleBottom";

import styles from "./article.module.css";

export default function ArticlePage() {
    const { articleSlug } = useParams();
    const location = useLocation();

    const { categoryId, articleId } = parseArticleUrl(articleSlug);

    const { status, article, related } = useArticle(
        categoryId,
        articleId
    );

    const shown = location.state?.article ?? article;
    const category = getCategoryById(categoryId);

    const dispatch = useDispatch();
    const user = useSelector(selectCurrentUser);

    // Lưu lịch sử bài viết đã xem
    useEffect(() => {
        if (user && shown) {
            dispatch(
                addViewed({
                    email: user.email,
                    article: shown,
                })
            );
        }
    }, [dispatch, user, shown]);

    // Xử lý trạng thái tải dữ liệu
    let content;

    if (!shown && status === "loading") {
        content = <Loading />;
    } else if (!shown && status === "error") {
        content = (
            <ErrorBox message="Không tải được bài viết." />
        );
        } else if (!shown) {
        content = (
            <div>
                <ErrorBox message="Bài đã ra khỏi feed." />
                <p style={{ textAlign: "center", marginTop: 12 }}>
                    <a
                        href={`https://www.24h.com.vn${location.pathname}`}
                        target="_blank"
                        rel="noreferrer"
                    >
                        Đọc bài gốc trên 24h
                    </a>
                </p>
            </div>
        );
    } else {
        content = (
            <>
                <div className={styles.main}>
                    <ArticleHeader
                        article={shown}
                        category={category}
                    />

                    <ArticleBody article={shown} />

                    <RelatedNews items={related} />

                    <ArticleBottom currentId={shown.id} />
                </div>

                <ArticleSidebar currentId={shown.id} />
            </>
        );
    }

    return (
        <main className={styles.page}>
            {content}
        </main>
    );
}
