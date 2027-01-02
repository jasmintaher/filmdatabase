import { Link } from "react-router";
import { API_URL } from "../api/api.js";

export default function ActorCard({ actor, size = "standard" }) {
    return (
        <div className={`actor-card ${size}`}>
            <Link to={`/actors/${actor.id}`}>
                <img
                    className="actor-portrait"
                    src={`${API_URL}${actor.actor_portrait}`}
                    alt={`${actor.actor_firstname} ${actor.actor_lastname}`}
                />
                <p>
                    {actor.actor_firstname}{" "}
                    {actor.actor_lastname}
                </p>
            </Link>
        </div>
    );
}