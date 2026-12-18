import {Routes, Route, useLocation, BrowserRouter} from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import PageTransition from "./components/transitions/PageTransition.jsx";
import LandingPage from "./components/pages/LandingPage.jsx";
import RoomsPage from "./components/pages/RoomsPage.jsx";
import GalleryPage from "./components/pages/GalleryPage.jsx";

function AnimatedRoutes() {
    const location = useLocation();

    const handleExitComplete = () => {
        window.scrollTo(0, 0);
    };

    return (
        <div className="relative w-full min-h-screen [overflow-x:clip] bg-[#FCE2B8]">
            <AnimatePresence mode="popLayout" onExitComplete={handleExitComplete} initial={false}>
                <Routes location={location} key={location.pathname}>
                    <Route
                        path="/"
                        element={
                            <PageTransition>
                                <LandingPage />
                            </PageTransition>
                        }
                    />
                    <Route
                        path="/the-house"
                        element={
                            <PageTransition>
                                <RoomsPage />
                            </PageTransition>
                        }
                    />
                    <Route
                        path="/gallery"
                        element={
                            <PageTransition>
                                <GalleryPage />
                            </PageTransition>
                        }
                    />
                </Routes>
            </AnimatePresence>
        </div>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <div className="w-full min-h-screen overflow-x-hidden bg-[#FCE2B8]">
                <AnimatedRoutes />
            </div>
        </BrowserRouter>
    );
}
