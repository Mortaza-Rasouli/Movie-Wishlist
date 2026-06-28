
import { useState, useEffect } from "react";
import MovieCard from "./MovieCard";
import Button from "./Button";

const defaultMovies = [
  {
    Title: "Dune: Part Two",
    Year: "2024",
    imdbID: "tt15239678",
    Poster: "/images/Dune Part Two.jpg",
  },
  {
    Title: "Deadpool & Wolverine",
    Year: "2024",
    imdbID: "tt6263850",
    Poster: "/images/Deadpool & Wolverine.jpg",
  },
  {
    Title: "Godzilla x Kong: The New Empire",
    Year: "2024",
    imdbID: "tt14539740",
    Poster: "/images/Godzilla x Kong.jpg",
  },
  {
    Title: "Kung Fu Panda 4",
    Year: "2024",
    imdbID: "tt21692408",
    Poster: "/images/Kung Fu Panda 4.jpg",
  },
  {
    Title: "Despicable Me 4",
    Year: "2024",
    imdbID: "tt7510222",
    Poster: "/images/Despicable Me 4.jpg",
  },
  {
    Title: "The Fall Guy",
    Year: "2024",
    imdbID: "tt1684562",
    Poster: "/images/The Fall Guy.jpg",
  },
  {
    Title: "Kingdom of the Planet of the Apes",
    Year: "2024",
    imdbID: "tt11389872",
    Poster: "/images/Kingdom of the Planet of the Apes.jpg",
  },
  {
    Title: "Furiosa: A Mad Max Saga",
    Year: "2024",
    imdbID: "tt12037194",
    Poster: "/images/Furiosa A Mad Max Saga.jpg",
  },
  {
    Title: "A Quiet Place: Day One",
    Year: "2024",
    imdbID: "tt13433802",
    Poster: "/images/A Quiet Place Day One.jpg",
  },
];

const KEY = "bae4578c";

export default function MovieList({ query, handleAddWishlist, addWishlist }) {
  const [movies, setMovies] = useState(defaultMovies);
  const [movieRatings, setMovieRatings] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getMovies() {
      if (!query.trim()) {
        setMovies(defaultMovies);
        setError("");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${KEY}&s=${query}`,
        );

        const data = await response.json();

        if (data.Response === "True") {
          setMovies(data.Search);
        } else {
          setMovies([]);
          setError(data.Error);
        }
      } catch (err) {
        console.log(err);
        setMovies([]);
        setError(
          "Something went wrong. please try again, and check your internet connection.",
        );
      } finally {
        setLoading(false);
      }
    }

    getMovies();
  }, [query]);

  return (
    <>
      <div className="space-y-4 mt-5 w-full">
        <h1 className="font-semibold text-gray-700">📺 NEW RELEASES</h1>

        {/* loading */}
        {loading && <p className="text-gray-800 font-semibold">Loading...</p>}

        {/* error */}
        {!loading && error && (
          <p className="text-red-600 font-semibold">{error}</p>
        )}

        {/* movie list */}
        {!loading &&
          !error &&
          movies.map((movie) => (
            <MovieCard key={movie.imdbID}>
              <div className="bg-white flex flex-col sm:flex-row rounded-xl w-full lg:w-138 p-4 gap-4">
                <img
                  className="w-full sm:w-28 h-72 sm:h-32 object-cover rounded-xl"
                  src={movie.Poster}
                  alt={movie.Title}
                />

                <div className="flex flex-col justify-between flex-1">
                  <div>
                    <h1 className="font-semibold pb-1 wrap-break-word">
                      {movie.Title}
                    </h1>

                    <p className="text-[14px] text-gray-700">{movie.Year}</p>
                  </div>

                  {addWishlist.some((m) => m.imdbID === movie.imdbID) ? (
                    <Button className="font-medium text-green-600 self-start">
                      Added ✓
                    </Button>
                  ) : (
                    <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                      <select
                        value={movieRatings[movie.imdbID] || 3}
                        onChange={(e) =>
                          setMovieRatings((prev) => ({
                            ...prev,
                            [movie.imdbID]: Number(e.target.value),
                          }))
                        }
                        className="outline-none border p-1 border-gray-300 bg-gray-50 rounded-md text-[14px]"
                      >
                        <option value={1}>⭐</option>
                        <option value={2}>⭐⭐</option>
                        <option value={3}>⭐⭐⭐</option>
                        <option value={4}>⭐⭐⭐⭐</option>
                        <option value={5}>⭐⭐⭐⭐⭐</option>
                      </select>

                      <Button
                        onClick={() =>
                          handleAddWishlist({
                            ...movie,
                            rating: movieRatings[movie.imdbID] || 3,
                          })
                        }
                        className="py-1 px-3 font-medium rounded-[10px] bg-indigo-500 text-white"
                      >
                        + Wishlist
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </MovieCard>
          ))}
      </div>
    </>
  );
}
