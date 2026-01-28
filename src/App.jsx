import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./components/Home";
import Biography from "./components/Biography";
import FamousPainting from "./components/FamousPainting";
import Gallery from "./components/Gallery";

export default function App() {
    return (
        <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/biography" element={<Biography />} />
                <Route path="/famous-painting" element={<FamousPainting />} />
                <Route path="/gallery" element={<Gallery />} />
                {}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </div>
    );
}
