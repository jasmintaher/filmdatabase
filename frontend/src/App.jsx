import { Routes, Route, Navigate } from "react-router";
import Layout from "./components/Layout.jsx";

// PAGES
import FilmsPage from './pages/FilmsPage.jsx';
import FilmDetailsPage from './pages/FilmDetailsPage.jsx';
import Actorspage from './pages/Actorspage.jsx';
import ActorDetailsPage from './pages/ActorDetailsPage.jsx';
import DirectorsPage from './pages/DirectorsPage.jsx';
import DirectorDetailsPage from './pages/DirectorDetailsPage.jsx';

export default function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                {/* Films routes */}
                <Route path="/" element={<Navigate to="/films" replace />} />
                <Route path="/films" element={<FilmsPage />} />
                <Route path="/films/:id" element={<FilmDetailsPage />} />
                {/* Actors routes */}
                <Route path="/actors" element={<Actorspage />} />
                <Route path="/actors/:id" element={<ActorDetailsPage />} />
                {/* Directors routes */}
                <Route path="/directors" element={<DirectorsPage />} />
                <Route path="/directors/:id" element={<DirectorDetailsPage />} />
            </Route>
        </Routes>
    );
}