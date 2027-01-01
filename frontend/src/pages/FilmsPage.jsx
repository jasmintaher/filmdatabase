import { useState, useEffect } from "react";
import { getAllFilms } from "../api/films.api.js";

export default function FilmsPage() {
  const [films, setFilms] = useState([]);

  useEffect(() => {
    async function fetchFilms() {
      const result = await getAllFilms();
      setFilms(result.data);
    }

    fetchFilms();
  }, []);

  return(
    <>
      <h1>All Films</h1>
      <p>{JSON.stringify(films)}</p>
    </>
  )
}