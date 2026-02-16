import { useState } from "react"
import type { IMovie } from "./types/movie"
import MovieItem from "./components/MovieItem"
import "./App.css"

function App() {
  const [movies, setMovies] = useState<IMovie[]>([])
  const [text, setText] = useState<string>("")

  const addMovie = (): void => {
    if (text.trim() === "") return

    const newMovie: IMovie = {
      id: Date.now(),
      title: text,
      watched: false,
      like: null,
    }

    setMovies([...movies, newMovie])
    setText("")
  }

  const deleteMovie = (id: number): void => {
    setMovies(movies.filter((movie) => movie.id !== id))
  }

  const toggleWatched = (id: number): void => {
    setMovies(
      movies.map((movie) =>
        movie.id === id
          ? { ...movie, watched: !movie.watched, like: null }
          : movie
      )
    )
  }

  const setLike = (
    id: number,
    value: "like" | "dislike"
  ): void => {
    setMovies(
      movies.map((movie) =>
        movie.id === id
          ? { ...movie, like: value }
          : movie
      )
    )
  }

  return (
    <div className="container">
      <h1>Movie Tracker TS</h1>

      <div className="add">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter movie..."
        />
        <button onClick={addMovie}>Add</button>
      </div>

      {movies.map((movie) => (
        <MovieItem
          key={movie.id}
          movie={movie}
          onDelete={deleteMovie}
          onToggleWatched={toggleWatched}
          onLike={setLike}
        />
      ))}
    </div>
  )
}

export default App