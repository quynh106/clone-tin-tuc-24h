import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { getCategoryByPath } from "../../config/categories";
import { useFeed } from "../../hooks/useFeed";
import { loadFeed } from "../../store/feedSlice";
import ArticleCard from "../../components/common/ArticleCard";
import SectionTitle from "../../components/common/SectionTitle";
import SidebarList from "../../components/common/SidebarList";
import Loading from "../../components/common/Loading";
import ErrorBox from "../../components/common/ErrorBox";
import NotFoundPage from "../search/NotFoundPage";
import "./category-page.css";

const PAGE_SIZE = 10;

export default function CategoryPage() {
    const location = useLocation();
    const category = getCategoryByPath(location.pathname.replace(/\/$/, ""));

    const dispatch = useDispatch();
    const byFeed = useSelector((s) => s.feed.byFeed);

    const feeds = useMemo(
        () =>
            category
                ? [category.feed, ...(category.relatedFeeds || [])].filter(Boolean)
                : [],
        [category]
    );

    // Cột phải: tin trong ngày (trang Tin tức thì hiện Bóng đá để khỏi trùng)
    const isNews = category?.feed === "tintuctrongngay";
    const sidebar = useFeed(isNews ? "bongda" : "tintuctrongngay");

    // Số tin đang hiện, tính riêng cho từng chuyên mục
    const [more, setMore] = useState({ id: null, count: PAGE_SIZE });

    const loadAll = useCallback(() => {
        feeds.forEach((feed) => dispatch(loadFeed(feed)));
    }, [feeds, dispatch]);

    useEffect(() => {
        loadAll();
    }, [loadAll]);

    if (!category) {
        return <NotFoundPage />;
    }

    // Gộp tin của các feed, bỏ bài trùng, mới nhất lên đầu
    const entries = feeds.map((feed) => byFeed[feed]);
    const articles = [
        ...new Map(
            entries
                .flatMap((entry) => entry?.data ?? [])
                .filter((article) => article.title && article.url)
                .map((article) => [article.url, article])
        ).values(),
    ].sort((a, b) => new Date(b.pubDate || 0) - new Date(a.pubDate || 0));

    const loading = entries.some((entry) => !entry || entry.status === "loading");
    const failed =
        entries.length > 0 && entries.every((entry) => entry?.status === "error");

    const [first, ...others] = articles;
    const side = others.slice(0, 3);
    const rest = others.slice(3);
    const count = more.id === category.id ? more.count : PAGE_SIZE;

    return (
        <div className="category-page">
            <SectionTitle title={category.name} />

            {!first && loading && <Loading />}

            {!first && failed && <ErrorBox onRetry={loadAll} />}

            {!first && !loading && !failed && (
                <p className="category-page__message">
                    Chưa có dữ liệu cho chuyên mục này.
                </p>
            )}

            {first && (
                <section className="category-page__top">
                    <ArticleCard
                        article={first}
                        variant="overlay"
                        showSummary
                        showCategory={false}
                    />

                    <div className="category-page__side">
                        {side.map((article) => (
                            <ArticleCard
                                key={article.url}
                                article={article}
                                variant="horizontal"
                                size="sm"
                                showCategory={false}
                            />
                        ))}
                    </div>
                </section>
            )}

            {rest.length > 0 && (
                <div className="category-page__body">
                    <section>
                        <SectionTitle title="Tin mới nhất" size="md" />

                        <div className="category-page__list">
                            {rest.slice(0, count).map((article) => (
                                <ArticleCard
                                    key={article.url}
                                    article={article}
                                    variant="horizontal"
                                    showSummary
                                    showCategory={false}
                                />
                            ))}
                        </div>

                        {count < rest.length && (
                            <button
                                type="button"
                                className="category-page__more"
                                onClick={() =>
                                    setMore({ id: category.id, count: count + PAGE_SIZE })
                                }
                            >
                                Xem thêm
                            </button>
                        )}
                    </section>

                    <SidebarList
                        title={isNews ? "Bóng đá" : "Tin trong ngày"}
                        articles={sidebar.data}
                    />
                </div>
            )}
        </div>
    );
}
