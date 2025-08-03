import { useEffect, useState } from "react";
import {
  HiOutlineBell,
  HiOutlineBookmark,
  HiOutlineColorSwatch,
  HiOutlineGlobeAlt,
  HiOutlineHome,
  HiOutlineMail,
} from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosClient";

const Sidebar = ({ collapsed, setCollapsed, setShowRightSidebar }) => {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const [fullname, setFullname] = useState("");
  const menuItems = [
    { label: "Home", icon: HiOutlineHome },
    { label: "Messages", icon: HiOutlineMail },
    // { label: "Bookmarks", icon: HiOutlineBookmark },
    // { label: "Theme", icon: HiOutlineColorSwatch },
  ];
  const handleItemClick = (item, index) => {
    setActiveIndex(index);
    navigate(item.path);
    if (item.label === "Messages") {
      navigate("/message");
      setCollapsed(true);
      setShowRightSidebar(false);
    } else if (item.label === "Home") {
      navigate("/");
      setCollapsed(false);
      setShowRightSidebar(true);
    } else if (item.label === "Explore") {
      navigate("/");
      setCollapsed(false);
      setShowRightSidebar(true);
    } else if (item.label === "Theme") {
      navigate("/");
      setCollapsed(false);
      setShowRightSidebar(true);
    } else {
      setCollapsed(false);
      setShowRightSidebar(true);
    }
  };
  useEffect(() => {
    const getInforUser = async () => {
      try {
        const response = await api.get("getInfoUser");
        setFullname(response.data.fullName);
      } catch (err) {
        console.log(err.message);
      }
    };
    getInforUser();
  }, []);
  return (
    <div className="hidden sm:flex  flex-col w-full h-screen overflow-auto bg-white border-r border-gray-200">
      <div className="bg-white flex gap-2  py-4 rounded-xl w-full pl-4 items-center ">
        <img
          className="h-10 w-10 rounded-full"
          src="https://i.pinimg.com/474x/5e/e0/82/5ee082781b8c41406a2a50a0f32d6aa6.jpg"
          alt=""
        />
        <div>
          {!collapsed && (
            <div onClick={() => handleItemClick("/profile")}>
              <a className="text-sm">{fullname}</a>
              <p className="text-gray-400">@nqa</p>
            </div>
          )}
        </div>
      </div>
      <div className="bg-white rounded-xl w-full ">
        <ul className="">
          {menuItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <li
                key={index}
                onClick={() => {
                  handleItemClick(item, index);
                }}
                className={`relative py-4 px-6 flex items-center gap-4 cursor-pointer h-[75px]
                  hover:bg-[#efeef4] hover:text-[#674bda]
                  transition-all duration-300
                  ${activeIndex === index ? "text-[#674bda] bg-[#efeef4] " : ""}
                `}
              >
                <span
                  className={`absolute left-0 top-0 h-full w-2 bg-[#674bda] 
                    transition-transform duration-300 text-sm
                    ${activeIndex === index ? "scale-y-100" : "scale-y-0"}
                  `}
                ></span>
                <IconComponent className="text-xl" />
                {!collapsed && <span>{item.label}</span>}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
