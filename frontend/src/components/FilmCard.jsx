import { Link } from "react-router";
import { API_URL } from "../api/api.js";

export default function FilmCard({ film }) {
    return (
        <div className="film-card">
            <Link to={`/films/${film.id}`}>
                <img
                    className="film-poster"
                    src={`${API_URL}${film.poster}`}
                    alt={film.film_title}
                />
                <h2>{film.film_title}</h2>
                <p>{film.release_year}</p>
            </Link>
        </div>
    );
}