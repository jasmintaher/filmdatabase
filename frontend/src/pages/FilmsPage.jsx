import { useState, useEffect } from "react";
import { getAllFilms } from "../api/films.api.js";
import FilmCard from "../components/FilmCard.jsx";

export default function FilmsPage() {
  const [films, setFilms] = useState([]);

  useEffect(() => {
    async function fetchFilms() {
      const result = await getAllFilms();
      setFilms(result.data);
    }

    fetchFilms();
  }, []);

  return (
    <>
      <h1>All Films</h1>
      <div className="films-grid">
        {films.map((film) => (
          <FilmCard key={film.id} film={film} />
        ))}
      </div>
    </>
  )
}