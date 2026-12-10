import AppRouter from "./router";
import ScrollToTop from "../components/common/ScrollToTop";

import AuthModal from "../components/auth/AuthModal";
import NoticeModal from "../components/auth/NoticeModal";

export default function App() {
  return (
    <>
     
      <ScrollToTop />
      <AppRouter />
      <AuthModal />
      <NoticeModal />
    </>
  );
}
