import MovieCardWatchlist from "./MovieCardWatchlist.jsx";

export default function WatchlistMovieGrid({ movies }) {
  return (
    <div className="grid">
      {movies.map((movie) => {
        console.log("Watchlist imdbID:", movie.imdbID);
        return <MovieCardWatchlist key={movie.imdbID} movie={movie} />;
      })}
    </div>
  );
}
