import { useState } from "react";
import Logo from "./Logo";
import SearchBar from "./SearchBar";
import UserMenu from "./UserMenu";

const Header = ({ collapsed }) => {
  const [hiddenSearch, setHiddenSearch] = useState(true);
  return (
    <div
      className={`${
        collapsed
          ? "hidden"
          : "fixed top-0 left-0 right-0  z-50 flex justify-between py-2 bg-white w-full px-12"
      }`}
    >
      <Logo hiddenSearch={hiddenSearch} />
      <SearchBar hiddenSearch={hiddenSearch} />
      <UserMenu hiddenSearch={hiddenSearch} setHiddenSearch={setHiddenSearch} />
    </div>
  );
};

export default Header;
