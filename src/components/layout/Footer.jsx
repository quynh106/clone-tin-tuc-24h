
import { Link } from "react-router-dom";
import { CATEGORIES } from "../../config/categories";
import "./Footer.css";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-top">
                    <div className="footer-brand">
                        <h2>24H.COM.VN</h2>
                        <p>
                            Tin tức 24h cập nhật nhanh chóng,
                            chính xác và liên tục.
                        </p>
                    </div>

                    <div className="footer-column">
                        <h3>CHUYÊN MỤC</h3>
                        {CATEGORIES.map((category) => (
                            <Link
                                key={category.id}
                                to={category.path}
                            >
                                {category.name}
                            </Link>
                        ))}
                    </div>

                    <div className="footer-column">
                        <h3>THÔNG TIN</h3>
                        <Link to="/">Trang chủ</Link>
                        <Link to="/">Giới thiệu</Link>
                        <Link to="/">Liên hệ</Link>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>
                        © 2026 24H.COM.VN. Bản quyền thuộc về nhóm thực hiện.
                    </p>
                </div>

            </div>
        </footer>
    );
}
