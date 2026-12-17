import './App.css';

import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';

import LandingPage from './components/pages/LandingPage.jsx';
import RoomsPage from './components/pages/RoomsPage.jsx';
import GalleryPage from "./components/pages/GalleryPage";

function AnimatedRoutes() {
    const location = useLocation();

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<LandingPage />} />
                <Route path="/the-house" element={<RoomsPage />} />
                <Route path="gallery" element={<GalleryPage />} />
            </Routes>
        </AnimatePresence>
    );
}

function App() {
    return (
        <div className="min-h-screen overflow-x-hidden font-['Times_New_Roman','Libre_Baskerville',Times,serif]">
            <BrowserRouter>
                <AnimatedRoutes />
            </BrowserRouter>
        </div>
    );
}

export default App;
