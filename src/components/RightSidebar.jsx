import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { follow, unFollow } from "../api/followService";
import { findAll } from "../api/userService";

const RightSidebar = () => {
  const [friend, setFriend] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    const showFriend = async () => {
      try {
        const res = await findAll();
        setFriend(res.data);
      } catch (err) {
        console.error(err.data.message);
      }
    };
    showFriend();
  }, []);
  const handleFollow = async (userId, currentlyFollowing) => {
    try {
      setFriend((prev) =>
        prev.map((user) =>
          userId === user.id
            ? { ...user, isFollowing: !currentlyFollowing }
            : user
        )
      );

      if (currentlyFollowing) {
        await unFollow(userId);
      } else {
        await follow(userId);
      }
    } catch (err) {
      console.error(err.message);
    }
  };

  const handleNavigateToProfile = (username) => {
    navigate(`/profile/${username}`);
  };
  return (
    <div className="flex flex-col  space-y-4">
      <div className="bg-white mr-3  px-2 py-4 flex flex-col space-y-2 border-l border-gray-200">
        <p className="font-semibold text-sm">Gợi ý cho bạn</p>

        <div className="space-y-2">
          {friend.map((item, index) => (
            <div
              key={index}
              className="flex gap-2 items-center justify-between "
            >
              <div className="flex items-center gap-2">
                <img
                  className="hidden sm:block h-10 w-10 rounded-full"
                  src="https://i.pinimg.com/474x/5e/e0/82/5ee082781b8c41406a2a50a0f32d6aa6.jpg"
                  alt=""
                />
                <div>
                  <p className="cursor-pointer" onClick={() => handleNavigateToProfile(item.username)}>
                    {item.fullName}
                  </p>
                  <p className="text-[12px] text-gray-500">@{item.username}</p>
                </div>
              </div>
              <button
                onClick={() => handleFollow(item.id, item.isFollowing)}
                className={`px-5 py-2  rounded-2xl text-white text-sm cursor-pointer ${
                  item.isFollowing
                    ? "bg-gray-500 "
                    : "bg-blue-500 hover:bg-blue-300 transform transition-transform hover:scale-105 duration-300"
                }`}
              >
                {item.isFollowing ? "Following" : "Follow"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;
