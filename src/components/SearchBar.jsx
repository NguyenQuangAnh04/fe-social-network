import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { findByName } from "../api/userService";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState([]);
  const navigate = useNavigate();
  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);
    if (!value.trim()) {
      setSearch([]);
      return;
    }
    try {
      const response = await findByName(value);
      setSearch(response.data);
    } catch (err) {
      console.error(err.message);
    }
  };
  console.log(search)
  // const slugify = (str) => {
  //   return str
  //     .toLowerCase()
  //     .normalize("NFD")
  //     .replace(/[\u0300-\u036f]/g, "")
  //     .replace(/[^a-z0-9 ]/g, "")
  //     .trim()
  //     .replace(/\s+/g, "-");
  // };
  const handleSuggest = (friend) => {
    setQuery(friend.fullName);
    navigate(`/profile/${friend.username}`);
    setSearch([]);
  };
  const handleClickSearch = async () => {
    if (!query.trim()) {
      setSearch([]);
      return;
    }
    try {
      const response = await findByName(query);
      setSearch(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div className="relative max-w-[500px]">
        <input
          className="w-full md:w-[500px] max-w-[500px] bg-[#efeef4] rounded-3xl py-2 px-7 pl-15 focus:ring-0 focus:outline-none"
          type="text"
          placeholder="Search for creators, inspirations, and project"
          value={query}
          onChange={(e) => handleSearch(e)}
        />
        <button
          className="absolute left-5 top-0 bottom-1 cursor-pointer"
          onClick={() => handleClickSearch()}
        >
          <FontAwesomeIcon icon={faSearch} />
        </button>
        <ul className="absolute w-full z-10 bg-[#efeef4] rounded max-h-40 overflow-y-auto mt-2">
          {search.map((item, index) => (
            <li
              key={index}
              className="px-4 py-2 cursor-pointer"
              onClick={() => handleSuggest(item)}
            >
              {item.fullName}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SearchBar;
