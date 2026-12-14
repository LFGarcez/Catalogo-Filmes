function SearchBar({ search, setSearch }) {
  return (
    <input
      type="search"
      placeholder="Buscar filme pelo nome..."
      value={search}
      onChange={(event) => setSearch(event.target.value)}
      className="w-full border rounded-lg p-3 mb-6"
    />
  );
}

export default SearchBar;
