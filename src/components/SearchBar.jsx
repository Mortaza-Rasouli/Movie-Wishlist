import Button from "./Button";

export default function SearchBar({ query, setQuery }) {
  return (
    <>
      <div className="flex items-center rounded-xl bg-white w-full">
        <span className="ml-3 mr-2 shrink-0">🔍</span>

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          type="text"
          placeholder="Search for a movie..."
          className="outline-none h-12 flex-1 min-w-0 pr-2"
        />

        {query && (
          <Button
            onClick={() => setQuery("")}
            className="text-[27px] text-gray-500 mr-3 font-bold hover:cursor-pointer hover:text-red-600 transition-all duration-300 shrink-0"
          >
            ×
          </Button>
        )}
      </div>
    </>
  );
}
