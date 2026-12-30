import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Routes, Route, BrowserRouter } from "react-router";
import FilmsPage from './pages/FilmsPage.jsx';
import FilmDetailsPage from './pages/FilmDetailsPage.jsx';
import ActorsPage from './pages/ActorsPage.jsx';
import ActorDetailsPage from './pages/ActorDetailsPage.jsx';
import DirectorsPage from './pages/DirectorsPage.jsx';
import DirectorDetailsPage from './pages/DirectorDetailsPage.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App>
        <Routes>
          <Route path="/" element={<FilmsPage />} />
          <Route path="/films/:id" element={<FilmDetailsPage />} />
          <Route path="/actors" element={<ActorsPage />} />
          <Route path="/actors/:id" element={<ActorDetailsPage />} />
          <Route path="/directors" element={<DirectorsPage />} />
          <Route path="/directors/:id" element={<DirectorDetailsPage />} />
        </Routes>
      </App>
    </BrowserRouter>
  </StrictMode>
)