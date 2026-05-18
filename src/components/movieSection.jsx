import { useEffect, useState } from "react";
import axios from "axios";


export default function MovieSection() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Movies
  useEffect(() => {
    const fetchMovies = async () => {

        console.log(`${import.meta.env.VITE_BASE_URL}?api_key=${import.meta.env.VITE_MOVIE_API}`);

      try {
        setLoading(true);
        
        const response = await axios.get(
          `${import.meta.env.VITE_BASE_URL}?api_key=${import.meta.env.VITE_MOVIE_API}`);

        setMovies(response.data.results);
      } catch (err) {
        setError("Failed to fetch movies");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  // Loading State
  if (loading) {
    return (
      <div className="text-center py-5">
        <h3>Loading movies...</h3>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="text-center py-5 text-danger">
        <h3>{error}</h3>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row g-4">
        {movies.map((movie) => (
          <div className="col-lg-3 col-md-6" key={movie.id}>
            {/* Single Movie Card */}
            <div className="card bg-black text-light border-0 rounded-4 overflow-hidden shadow-lg h-100">
              
              {/* Movie Poster */}
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                className="card-img-top"
                alt={movie.title}
                style={{
                  height: "350px",
                  objectFit: "cover",
                }}
              />

              {/* Card Body */}
              <div className="card-body d-flex flex-column">
                <h5 className="fw-bold">{movie.title}</h5>

                <p className="text-secondary small">
                  {movie.overview.slice(0, 80)}...
                </p>

                <div className="mt-auto">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="badge bg-warning text-dark">
                      ⭐ {movie.vote_average}
                    </span>

                    <span className="small text-secondary">
                      {movie.release_date}
                    </span>
                  </div>

                  <button className="btn btn-warning w-100 fw-semibold">
                    Watch Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}