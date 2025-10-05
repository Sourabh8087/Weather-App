
export default function SearchBar({ value, onChange, onSearch, onClear }) {
  return (
    <div className="search">
      <input
        className="search-input"
        placeholder="Enter city name"
        value={value}
        onChange={e => onChange(e.target.value)}
      />
      <button onClick={onSearch}>Search</button>
      <button onClick={onClear}>Clear</button>
    </div>
  );
}
