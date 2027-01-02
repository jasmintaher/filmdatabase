import { NavLink } from "react-router";

export default function Navbar() {
    return (
        <nav>
            <NavLink to="/films">Films</NavLink>
            <NavLink to="/actors">Actors</NavLink>
            <NavLink to="/directors">Directors</NavLink>
        </nav>
    )
}