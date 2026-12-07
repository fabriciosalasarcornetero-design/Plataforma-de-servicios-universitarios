import { HashRouter, Routes, Route } from "react-router-dom";
import Header from "./views/components/Header";
import Footer from "./views/components/Footer";
import LoginModal from "./views/components/LoginModal";
import RequestModal from "./views/components/RequestModal";
import { FavoritesProvider } from "./controllers/FavoritesController";
import { UIProvider } from "./controllers/UIController";
import { useScrollToTop } from "./controllers/useScrollToTop";

import Home from "./views/pages/Home";
import Services from "./views/pages/Services";
import Categories from "./views/pages/Categories";
import ServiceDetail from "./views/pages/ServiceDetail";
import ProviderProfile from "./views/pages/ProviderProfile";
import PublishService from "./views/pages/PublishService";
import HowItWorksPage from "./views/pages/HowItWorksPage";
import About from "./views/pages/About";

function ScrollToTop() {
  useScrollToTop();
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <FavoritesProvider>
        <UIProvider>
          <div className="flex min-h-screen flex-col">
            <ScrollToTop />
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/servicios" element={<Services />} />
                <Route path="/servicios/:id" element={<ServiceDetail />} />
                <Route path="/categorias" element={<Categories />} />
                <Route path="/proveedores/:id" element={<ProviderProfile />} />
                <Route path="/publicar" element={<PublishService />} />
                <Route path="/como-funciona" element={<HowItWorksPage />} />
                <Route path="/nosotros" element={<About />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </main>
            <Footer />
          </div>
          <LoginModal />
          <RequestModal />
        </UIProvider>
      </FavoritesProvider>
    </HashRouter>
  );
}
