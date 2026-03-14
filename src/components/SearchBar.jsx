const SearchBar = ({ onSearch, placeholder = "Search photos, categories..." }) => {
  return (
    <div className="w-80">
      <input
        type="text"
        onChange={(e) => onSearch(e.target.value)}
        placeholder={placeholder}
        className="w-full px-5 py-2.5 bg-white border border-gray-300 rounded-full text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
      />
    </div>
  );
};

export default SearchBar;
