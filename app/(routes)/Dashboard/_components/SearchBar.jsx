import { useState } from 'react';

const SearchBar = ({ data, onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    const filteredData = data.filter((item) =>
      item.toLowerCase().includes(value.toLowerCase())
    );
    onSearch(filteredData);
  };

  return (
    <div >
      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={handleSearch}
        className="p-3 rounded-sm w-full border-b-2 max-w-[400px] border-primary focus:outline-none focus:border-b-green-700"
      />
    </div>
  );
};

export default SearchBar;
