import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import ArticleCard from "../../components/common/ArticleCard";
import Loading from "../../components/common/Loading";
import { HOME_FEEDS } from "../home/homeCategories";
import { loadFeed } from "../../store/feedSlice";
import { normalize } from "../../utils/text";

function SearchResults({ q }) {
  const dispatch = useDispatch();
  const byFeed = useSelector((s) => s.feed.byFeed);
  const [limit, setLimit] = useState(10);

  useEffect(() => {
    HOME_FEEDS.forEach(({ feed }) => dispatch(loadFeed(feed)));
  }, [dispatch]);

  const loading = HOME_FEEDS.some(({ feed }) => {
    const e = byFeed[feed];
    return !e || e.status === "loading";
  });

  const results = useMemo(() => {
    const words = normalize(q).split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    const seen = new Set();
    return HOME_FEEDS.flatMap(({ feed }) => byFeed[feed]?.data ?? [])
      .filter((a) => {
        if (seen.has(a.id)) return false;
        seen.add(a.id);
        const text = normalize(`${a.title} ${a.summary}`);
        return words.every((w) => text.includes(w));
      })
      .sort(
        (a, b) => (Date.parse(b.pubDate) || 0) - (Date.parse(a.pubDate) || 0),
      );
  }, [byFeed, q]);

  return (
    <div style={{ maxWidth: 900, margin: "24px auto", padding: "0 16px" }}>
      <h1 style={{ fontSize: 20, color: "#51ae5a" }}>
        KẾT QUẢ TÌM KIẾM: “{q}” {!loading && `(${results.length})`}
      </h1>
      {loading && results.length === 0 && <Loading />}
      {!loading && results.length === 0 && (
        <p>
          Không tìm thấy tin nào phù hợp. Thử từ khóa ngắn hơn hoặc có dấu/không
          dấu.
        </p>
      )}
      {results.slice(0, limit).map((a) => (
        <div
          key={a.id}
          style={{ padding: "14px 0", borderBottom: "1px solid #ededed" }}
        >
          <ArticleCard article={a} variant="horizontal" showSummary />
        </div>
      ))}
      {results.length > limit && (
        <div style={{ textAlign: "center", marginTop: 16 }}>
          <button
            type="button"
            onClick={() => setLimit((n) => n + 10)}
            style={{
              padding: "8px 22px",
              border: 0,
              borderRadius: 999,
              background: "#51ae5a",
              color: "#fff",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            + Xem thêm
          </button>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  const [params] = useSearchParams();
  const q = (params.get("q") ?? "").trim();
  if (!q) return <p style={{ padding: 24 }}>Nhập từ khóa vào ô tìm kiếm.</p>;
  return <SearchResults key={q} q={q} />;
  {
    /* key đổi thì reset "Xem thêm" */
  }
}
