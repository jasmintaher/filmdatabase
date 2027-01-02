import { Link } from "react-router";
import { API_URL } from "../api/api.js";

export default function DirectorCard({ director, size = "standard" }) {
    return (
        <div className={`director-card ${size}`}>
            <Link to={`/directors/${director.id}`}>
                <img
                    className="director-portrait"
                    src={`${API_URL}${director.director_portrait}`}
                    alt={`${director.director_firstname} ${director.director_lastname}`}
                />
                <p>
                    {director.director_firstname}{" "}
                    {director.director_lastname}
                </p>
            </Link>
        </div>
    );
}