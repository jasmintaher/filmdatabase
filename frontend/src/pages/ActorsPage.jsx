import {useEffect, useState} from "react";
import {getAllActors} from "../api/actors.api.js";
import ActorCard from "../components/ActorCard.jsx";

export default function ActorsPage() {
const [actors, setActors] = useState([]);
const [page, setPage] = useState(1);
const [order, setOrder] = useState("asc");
const [pagination, setPagination] = useState({ totalPages: 1 });
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
  const controller = new AbortController();

  async function loadActors() {
    setLoading(true);
    setError("");

    try {
      const result = await getAllActors(page, order, controller.signal);
      setActors(result.data);
      setPagination(result.pagination);
    } catch (error) {
      if (error.name !== "AbortError") {
        setError(error.message);
      }
    } finally {
      setLoading(false);
    }
  }

  loadActors();

  return () => {
    controller.abort();
  };  
  
}