import { useState } from "react";

const SearchMessage = ({ message, setShowListMessage, setActive }) => {
  const [filterSuggestions, setFilterSuggestions] = useState([]);
  const [content, setContent] = useState("");
  const handleSearchChange = (e) => {
    const value = e.target.value.toLowerCase();
    setContent(value);
    setShowListMessage(false);
    if (value.trim() === "") {
      setFilterSuggestions([]);
      setShowListMessage(true);
    } else {
      const filterItem = message.filter((item) =>
        item.fullname.toLowerCase().includes(value)
      );
      setFilterSuggestions(filterItem);
    }
  };
  const handleSelect = (item) => {
    setContent(item.name); // Gán lại input
    setFilterSuggestions([]); // Ẩn gợi ý
    setShowListMessage(true);
  };
  return (
    <div className="">
      <input
        type="text"
        name=""
        id=""
        onChange={handleSearchChange}
        className="bg-[#efeef4] px-3 py-2 rounded-xl focus:ring-0 focus:outline-none mb-2 w-full"
        placeholder="Search friend"
        value={content}
      />
      {filterSuggestions.length > 0 && (
        <ul className="bg-[#efeef4] px-3 py-2 rounded-xl z-50 space-y-2">
          {filterSuggestions.map((item, index) => (
            <li
              className="cursor-pointer flex items-center gap-3 "
              onClick={() => {
                handleSelect(item);
                setActive(item);
              }}
              key={index}
            >
              <img
                className="hidden sm:block h-10 w-10 rounded-full"
                src="https://i.pinimg.com/474x/5e/e0/82/5ee082781b8c41406a2a50a0f32d6aa6.jpg"
                alt=""
              />
              <p>{item.fullname}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchMessage;
