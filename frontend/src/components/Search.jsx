function Search({ keyword, setKeyword, onSearch }) {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Enter keywords (e.g. AI, Python)"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
      <button onClick={onSearch}>Search</button>
    </div>
  );
}

export default Search;