import MovieCard from "./MovieCard";

export default function MovieList({ movies, onSelect }) {
    return (
        <div className="movie-list">
            {movies.map((movie) => (
                <div key={movie.imdbID} onClick={() => onSelect(movie)}>
                    <MovieCard movie={movie} />
                </div>
            ))}
        </div>
    );
}
