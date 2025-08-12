// src/components/SearchBox.jsx
export default function SearchBox({ searchText, setSearchText }) {
  return (
    <div className="search-box">
        <div className="container">
        <input
      type="text"
      placeholder="Search..."
      value={searchText}
      onChange={(e) => setSearchText(e.target.value)}
      
    /></div>
    </div>
  );
}
