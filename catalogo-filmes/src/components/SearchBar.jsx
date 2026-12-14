import { Search } from 'lucide-react'

function SearchBar({ search, setSearch }) {
  return (   
    <div className="relative w-full">
      <Search
        size={22}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
    <input
      type="search"
      placeholder="Buscar filme pelo nome..."
      value={search}
      onChange={(event) => setSearch(event.target.value)}
      className="w-full 
      bg-white border 
      border-slate-300 
      rounded-lg 
      py-3 pl-12 pr-4 
      outline-none 
      focus:border-blue-500 
      focus:ring-2 f
      ocus:ring-blue-200 
      transition"
    />

    </div>
  )
}

export default SearchBar;
