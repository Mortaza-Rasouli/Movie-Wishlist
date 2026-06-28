
import "./index.css";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import WishlistPanel from "./components/WishlistPanel";
import { useState, useEffect } from "react";

function App() {
  const [query, setQuery] = useState("");

  const [addWishlist, setAddWishlist] = useState(() => {
    const storeWishlist = localStorage.getItem("wishlist");
    return storeWishlist ? JSON.parse(storeWishlist) : [];
  });

  const [sorted, setSorted] = useState("date");

  // section sort wishlist
  const sortedWishlist = [...addWishlist];

  if (sorted === "az") {
    sortedWishlist.sort((a, b) => a.Title.localeCompare(b.Title));
  }

  if (sorted === "za") {
    sortedWishlist.sort((a, b) => b.Title.localeCompare(a.Title));
  }

  if (sorted === "rating") {
    sortedWishlist.sort((a, b) => b.rating - a.rating);
  }

  // add to wishlist
  function handleAddWishlist(movie) {
    setAddWishlist((prev) => [...prev, movie]);
  }

  // remove item from wishlist
  function handleRemoveWishlist(id) {
    setAddWishlist((prev) => prev.filter((movie) => movie.imdbID !== id));
  }

  // remove all items from wishlist
  function handleRemoveAll() {
    setAddWishlist([]);
  }

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(addWishlist));
  }, [addWishlist]);

  return (
    <>
      <Header />

      <div className="flex flex-col lg:flex-row justify-center gap-8 mt-8 px-4 lg:px-0">
        <div className="w-full lg:w-auto">
          <SearchBar query={query} setQuery={setQuery} />

          <MovieList
            query={query}
            handleAddWishlist={handleAddWishlist}
            addWishlist={addWishlist}
          />
        </div>

        <WishlistPanel
          addWishlist={sortedWishlist}
          handleRemoveAll={handleRemoveAll}
          handleRemoveWishlist={handleRemoveWishlist}
          sorted={sorted}
          setSorted={setSorted}
        />
      </div>
    </>
  );
}

export default App;
