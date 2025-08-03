import { useState } from "react";

const RightSidebar = () => {
  const [friend] = useState([
    {
      id: 1,
      name: "Anna Nguyen",
      username: "@anna_nguyen",
      avatar: "https://randomuser.me/api/portraits/women/65.jpg",
      mutualFriends: 12,
    },
    {
      id: 2,
      name: "Bob Tran",
      username: "@bob_tran",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      mutualFriends: 8,
    },
    {
      id: 3,
      name: "Charlie Le",
      username: "@charlie_le",
      avatar: "https://i.pravatar.cc/150?img=12",
      mutualFriends: 5,
    },
    {
      id: 4,
      name: "Daisy Pham",
      username: "@daisy_pham",
      avatar: "https://randomuser.me/api/portraits/women/45.jpg",
      mutualFriends: 15,
    },
    {
      id: 5,
      name: "Ethan Hoang",
      username: "@ethan_hoang",
      avatar: "https://i.pravatar.cc/150?img=20",
      mutualFriends: 3,
    },
  ]);

  return (
    <div className="flex flex-col  space-y-4">
      <div className="bg-white mr-3  px-2 py-4 flex flex-col space-y-2 border-l border-gray-200">
        <p className="font-semibold text-sm">Gợi ý cho bạn</p>

        <div className="space-y-2">
          {friend.map((item, index) => (
            <div
              key={index}
              className="flex gap-2 items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <img
                  src={item.avatar}
                  alt=""
                  className="w-8 h-8 rounded-full"
                />
                <div>
                  <p>{item.name}</p>
                  <p className="text-sm text-gray-500">{item.username}</p>
                </div>
              </div>
              <button className="px-5 py-2 bg-blue-500 rounded-2xl text-white text-sm cursor-pointer hover:bg-blue-400 transition-transform duration-500 hover:scale-105">
                Follow
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;
