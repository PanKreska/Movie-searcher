export default function MovieModal({ movie, onClose }) {
    if (!movie) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>
                    ✖
                </button>

                <img src={movie.Poster} alt={movie.Title} />

                <h2>{movie.Title}</h2>
                <p>{movie.Year}</p>

                <p>
                    <strong>Gatunek:</strong> {movie.Genre}
                </p>
                <p>
                    <strong>Ocena:</strong> ⭐ {movie.imdbRating}
                </p>

                <p>{movie.Plot}</p>
            </div>
        </div>
    );
}
