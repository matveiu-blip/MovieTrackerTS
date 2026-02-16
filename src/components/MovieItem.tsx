import type { IMovie } from "../types/movie"
import LikeDislike from "./LikeDislike"

interface IMovieItemProps {
  movie: IMovie
  onDelete: (id: number) => void
  onToggleWatched: (id: number) => void
  onLike: (id: number, value: "like" | "dislike") => void
}

function MovieItem({
  movie,
  onDelete,
  onToggleWatched,
  onLike,
}: IMovieItemProps) {
  return (
    <div className="movie">
      <div className="left">
        <input
          type="checkbox"
          checked={movie.watched}
          onChange={() => onToggleWatched(movie.id)}
        />
        <span className={movie.watched ? "watched" : ""}>
          {movie.title}
        </span>
      </div>

      {movie.watched && (
        <LikeDislike
          value={movie.like}
          onLike={() => onLike(movie.id, "like")}
          onDislike={() => onLike(movie.id, "dislike")}
        />
      )}

      <button
        className="delete"
        onClick={() => onDelete(movie.id)}
      >
        Delete
      </button>
    </div>
  )
}

export default MovieItem
