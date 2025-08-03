import {
  faBars,
  faChevronDown,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosClient";
import { logout } from "../api/userService";

const UserMenu = ({ hiddenSearch, setHiddenSearch }) => {
  const [openModalUser, setOpenModalUser] = useState(false);
  const [showMobile, setShowMobile] = useState(false);
  const [openShowMobile, setOpenShowMobile] = useState(false);
  const toogleMenyMobile = () => {
    setShowMobile(!showMobile);
    setOpenShowMobile(!openShowMobile);
  };
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const handlegetInforUser = async () => {
    navigate(`/profile/${currentUser.username}`);
  };
  const logouts = async () => {
    const res = await logout();
    if (res.status === 200) window.location.href = "/login";
  };
  useEffect(() => {
    const getInforUser = async () => {
      try {
        const response = await api.get("/getInfoUser", {
          withCredentials: true,
        });
        setCurrentUser(response.data);
      } catch (err) {
        console.log(err.message);
      }
    };
    getInforUser();
  }, []);
  return (
    <div className="flex gap-2 items-center relative">
      <img
        className="hidden sm:block h-10 w-10 rounded-full"
        src="https://i.pinimg.com/474x/5e/e0/82/5ee082781b8c41406a2a50a0f32d6aa6.jpg"
        alt=""
      />
      <button
        className="hidden sm:block cursor-pointer"
        onClick={() => setOpenModalUser(!openModalUser)}
      >
        <FontAwesomeIcon icon={faChevronDown} />
      </button>
      <div className="">
        <button
          onClick={() => {
            toogleMenyMobile();
            setHiddenSearch(!hiddenSearch);
          }}
          className="sm:hidden cursor-pointer w-[20px]"
        >
          <FontAwesomeIcon icon={showMobile ? faTimes : faBars} />
        </button>
      </div>
      {openModalUser && (
        <ul className="absolute bg-white top-full right-0 w-[200px] rounded shadow-lg text-black border border-gray-200">
          <li
            className="p-2 hover:bg-gray-100 cursor-pointer"
            onClick={() => handlegetInforUser()}
          >
            <a>Profile</a>
          </li>
          <li className="p-2 hover:bg-gray-100 cursor-pointer">Settings</li>
          <li
            className="p-2 hover:bg-gray-100 cursor-pointer"
            onClick={() => logouts()}
          >
            Logout
          </li>
        </ul>
      )}
      <div
        className={`fixed inset-0 z-40 sm:hidden  ${
          openShowMobile
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Nền đen mờ */}
        <div className="absolute inset-0 bg-black/5 bg-opacity-50"></div>

        {/* Sidebar */}
        <div
          className={`fixed top-0 right-0 h-full w-80 bg-white shadow-lg transform transition-transform duration-400 ease-in-out ${
            openShowMobile ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center p-4 border-b ml-2">
            <h2>Menu</h2>
            <button
              onClick={toogleMenyMobile}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <FontAwesomeIcon icon={faTimes} className="text-gray-600" />
            </button>
          </div>
          <div>
            <ul className="space-y-4">
              <li className="text-xl font-medium text-gray-800 p-2 hover:bg-gray-100 cursor-pointer rounded">
                <a href="/">Home</a>
              </li>
              <li
                onClick={() => handlegetInforUser()}
                className="text-xl font-medium text-gray-800 p-2 hover:bg-gray-100 cursor-pointer rounded"
              >
                Profile
              </li>
              <li
                className="text-xl font-medium text-gray-800 p-2 hover:bg-gray-100 cursor-pointer rounded"
                onClick={() => logout()}
              >
                Logout
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserMenu;
