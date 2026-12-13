import { Link,NavLink, useNavigate } from "react-router-dom";
import { CATEGORIES } from "../../config/categories";
import "./Header.css";
import AccountMenu from "../auth/AccountMenu";
import { useState } from "react";

export default function Header() {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState("");
  const search = (e) => {
    e.preventDefault();
    const k = keyword.trim();
    if (k) navigate(`/tim-kiem?q=${encodeURIComponent(k)}`);
  };

  return (
    <header className="site-header">
      {/* TẦNG 1: THÔNG TIN VÀ TIỆN ÍCH */}
      <div className="header-top">
        <div className="header-top__container">
          <Link to="/" className="header-logo">
            <span className="header-logo__main">24H</span>
            <span className="header-logo__sub">.COM.VN</span>
            <small>TIN TỨC 24 GIỜ</small>
          </Link>

          <div className="header-top__divider"></div>

          <div className="header-utilities">
            <div className="utility-item">
              <span className="utility-icon">📈</span>
              <span>Giá vàng</span>
            </div>

            <div className="utility-item">
              <span className="utility-icon">📊</span>
              <span>Đoán tỷ số</span>
            </div>

            <div className="utility-item">
              <span className="utility-icon">📅</span>
              <span>Lịch</span>
            </div>
          </div>

          <form className="header-search" onSubmit={search}>
            <input
              type="search"
              placeholder="Nhập tin tức cần tìm"
              aria-label="Nhập tin tức cần tìm"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
            <button type="submit" aria-label="Tìm kiếm">
              ⌕
            </button>
          </form>

          <div className="header-login">
            <AccountMenu />
          </div>
        </div>
      </div>

      {/* TẦNG 2: MENU CHUYÊN MỤC */}
      <nav className="header-nav">
        <div className="header-nav__container">
          <button
            type="button"
            className="header-menu-button"
            aria-label="Menu"
          >
            ☰
          </button>

          <span className="header-nav__divider"></span>

          <Link to="/" className="header-home" aria-label="Trang chủ">
            <span>⌂</span>
          </Link>

          <div className="header-category-list">
            {CATEGORIES.map((category) => (
                <NavLink
                    key={category.id}
                    to={category.path}
                    className="header-category-link"
                >
                  {category.name}
                </NavLink>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
