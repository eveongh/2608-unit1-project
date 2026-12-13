import { useState } from "react";

const SearchBar = ({onSearch}) => {
    const [query, setQuery] = useState('');

    //search sends text
    const handleSearch = (e) => {
        e.preventDefault();
        onSearch(query);
    };

    //to empty search box and show everything again
    const handleClear = () =>{
        setQuery('');
        setSearch('');
    }

    return (
    <div className = "search-form">
        <form onSubmit={handleSearch}>
            <label>Search: </label>
            <input 
                type="text"
                id="searchbar"
                value={query}
                onChange={(e)=>setQuery(e.target.value)} 
            />
            <button type="submit" className="btn">Search</button>
            <button type="button" onClick={handleClear} className="btn">Clear</button>
        </form>
    </div>
  )
}
       
export default SearchBar;