import { Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Research from "./pages/Research";
import Team from "./pages/Team";
import Home from "./pages/Home";

function ComingSoon({ title }) {
    return (
        <div className="min-h-screen flex items-center justify-center text-5xl font-bold">
            {title}
        </div>
    );
}

export default function App() {
    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/research" element={<Research />} />

                <Route path="/team" element={<Team />} />

                <Route
                    path="/publications"
                    element={<ComingSoon title="Publications" />}
                />

                <Route
                    path="/gallery"
                    element={<ComingSoon title="Gallery" />}
                />

                <Route
                    path="/contact"
                    element={<ComingSoon title="Contact" />}
                />
            </Routes>

            <Footer />
        </>
    );
}