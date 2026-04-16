import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import MovieModal from "./components/MovieModal";
function App() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [movieDetails, setMovieDetails] = useState(null);

    useEffect(() => {
        if (selectedMovie) {
            fetchMovieDetails(selectedMovie.imdbID);
        }
    }, [selectedMovie]);
    const searchMovies = async (query) => {
        try {
            setLoading(true);
            setError(null);

            const res = await fetch(
                `https://www.omdbapi.com/?s=${query}&apikey=aa4feb4f`,
            );

            const data = await res.json();

            if (data.Response === "False") {
                setMovies([]);
                setError("Brak wyników");
            } else {
                setMovies(data.Search);
            }
        } catch (err) {
            setError("Coś poszło nie tak");
        } finally {
            setLoading(false);
        }
    };

    const fetchMovieDetails = async (id) => {
        const res = await fetch(
            `https://www.omdbapi.com/?i=${id}&apikey=aa4feb4f`,
        );

        const data = await res.json();
        setMovieDetails(data);
    };

    return (
        <div className="app">
            <h1>🎬 Movie Search</h1>
            <SearchBar onSearch={searchMovies} />
            {loading && <p>Ładowanie...</p>}
            {error && <p>{error}</p>}
            {!loading && !error && (
                <MovieList movies={movies} onSelect={setSelectedMovie} />
            )}
            <MovieModal
                movie={movieDetails}
                onClose={() => {
                    setSelectedMovie(null);
                    setMovieDetails(null);
                }}
            />
        </div>
    );
}

export default App;
