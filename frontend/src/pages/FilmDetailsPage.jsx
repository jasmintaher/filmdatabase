import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { getFilmById } from "../api/films.api.js";
import { API_URL } from "../api/api.js";
import DirectorCard from "../components/DirectorCard.jsx";
import ActorCard from "../components/ActorCard.jsx";

export default function FilmDetailsPage() {
  const { id } = useParams();
  const [film, setFilm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchFilm() {
      setLoading(true);
      setError(null);

      try {
        const result = await getFilmById(id);
        setFilm(result);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchFilm();
  }, [id]);

  if (loading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p>{error}</p>;
  }
  if (!film) {
    return <p>Film not found</p>;
  }

  return (
    <div className="film-details">
      <Link to="/films" className="back-link">
        Back to All Films
      </Link>

      {/* Film details */}
      <img
        className="film-details-poster"
        src={`${API_URL}${film.poster}`}
        alt={film.film_title}
      />
      <div className="film-trailer">
        <h2>Trailer</h2>

        {film.trailer && (
          <iframe
            className="trailer-video"
            src={film.trailer}
            title={`${film.film_title} Trailer`}
            allowFullScreen
          />
        )}
      </div>
      <div className="film-details-info">
        <h1>{film.film_title}</h1>
        <p>Release year: {film.release_year}</p>
        <p>Runtime: {film.runtime} min</p>
        <p>Language: {film.language}</p>
        <p>{film.genres.map((genre) => genre.genre_name).join(" | ")}</p>

        <div className="film-description">
          <h2>Description</h2>
          <p>{film.description}</p>
        </div>
      </div>

      {/* Film Director List */}
      <div className="film-director">
        <h2>Director</h2>

        {film.director && (
          <DirectorCard director={film.director} size="small" />
        )}
      </div>
      {/* Film Actors List */}
      <div className="film-actors">
        <h2>Actors</h2>

        <div className="film-actors-grid">
          {film.actors.map((actor) => (
            <ActorCard
              key={actor.id}
              actor={actor}
              size="small"
            />
          ))}
        </div>
      </div>
    </div>
  );
}