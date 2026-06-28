import Button from "./Button";
import MovieCard from "./MovieCard";

export default function WishlistPanel({
  addWishlist,
  handleRemoveWishlist,
  handleRemoveAll,
  sorted,
  setSorted,
}) {
  const avgRating =
    addWishlist.length === 0
      ? 0
      : addWishlist.reduce((sum, movie) => sum + movie.rating, 0) /
        addWishlist.length;

  return (
    <>
      <div className="w-full lg:w-100 min-h-50 self-start bg-white rounded-xl">
        <div className="flex items-center justify-between px-5 pt-4">
          <h1 className="font-bold text-gray-800 text-[18px]">
            My Wishlist{" "}
            <span className="text-gray-500 font-medium text-[14px]">
              ({addWishlist.length})
            </span>
          </h1>

          {/* clear all button */}
          <Button
            onClick={handleRemoveAll}
            className="text-red-600 transition-all duration-300 hover:scale-103"
          >
            Clear all
          </Button>
        </div>

        {addWishlist.length === 0 && (
          <p className="py-16 text-center text-gray-500">
            No movies saved yet.
          </p>
        )}

        {/*average rating and movie count*/}
        {addWishlist.length > 0 && (
          <div className="mx-4 mt-5 flex flex-wrap items-center gap-4 rounded-xl bg-indigo-50 px-4 py-3">
            <p className="text-indigo-500 font-medium">
              ⭐ Avg: {avgRating.toFixed(1)}
            </p>

            <p className="font-semibold text-gray-500">
              {addWishlist.length} Saved
            </p>
          </div>
        )}

        {/* sort movie */}
        {addWishlist.length > 1 && (
          <select
            value={sorted}
            onChange={(e) => setSorted(e.target.value)}
            className="outline-none border border-gray-300 rounded-md mx-4 mt-4 px-2 py-2 font-medium text-[14px] w-[calc(100%-2rem)] lg:w-auto"
          >
            <option value="date">Sort by: Date added</option>
            <option value="rating">Sort by: Rating ↓</option>
            <option value="az">Sort by: Title A-Z</option>
            <option value="za">Sort by: Title Z-A</option>
          </select>
        )}

        {/* movie card */}
        <div className="mt-6 px-4 pb-4">
          {addWishlist.map((movie) => (
            <MovieCard key={movie.imdbID}>
              <div className="flex items-start justify-between rounded-xl border border-gray-100 shadow shadow-gray-300 p-3 mb-4">
                <div className="flex gap-3 flex-1 min-w-0">
                  <img
                    className="w-20 h-28 rounded-md object-cover shrink-0"
                    src={movie.Poster}
                    alt="No poster"
                  />

                  <div className="min-w-0">
                    <h1 className="font-semibold wrap-break-word">
                      {movie.Title}
                    </h1>

                    <p className="text-gray-700 text-[14px] mt-1">
                      {movie.Year}
                    </p>

                    <p className="text-yellow-500 mt-1">
                      {"⭐".repeat(movie.rating)}
                    </p>
                  </div>
                </div>

                <Button
                  onClick={() => handleRemoveWishlist(movie.imdbID)}
                  className="text-[27px] text-gray-500 ml-3 hover:text-red-600 font-bold transition-all duration-300"
                >
                  ×
                </Button>
              </div>
            </MovieCard>
          ))}
        </div>
      </div>
    </>
  );
}
