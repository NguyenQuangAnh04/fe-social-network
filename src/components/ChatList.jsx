import { useState } from "react";
import SearchMessage from "./SearchMessage";

const ChatList = ({ message, activeChat, setActiveChat }) => {
  const [showListMessage, setShowListMessage] = useState(true);
  return (
    <div className="border-r border-gray-200 w-auto sm:w-120 flex flex-col overflow-y-auto relative ">
      <h1 className="font-bold hidden sm:block text-2xl mb-3 px-4 py-4">
        Message
      </h1>
      <SearchMessage
        message={message}
        setShowListMessage={setShowListMessage}
        setActive={setActiveChat}
      />
      <button className="absolute right-2"> </button>
      {showListMessage &&
        message.map((item, index) => (
          <div
            key={index}
            className={`flex justify-between cursor-pointer px-2 transition-all duration-300 ease-in-out ${
              activeChat?.id === item.id
                ? "bg-blue-50 border-l-4 border-l-blue-500 "
                : "bg-white border-l-4 border-l-transparent"
            }`}
            onClick={() => setActiveChat(item)}
          >
            <div className="flex items-center gap-4 p-4">
              <img
                className=" h-10 w-10 rounded-full"
                src="https://i.pinimg.com/474x/5e/e0/82/5ee082781b8c41406a2a50a0f32d6aa6.jpg"
                alt=""
              />
              <div>
                <p
                  className={`${
                    activeChat?.id === item.id
                      ? "text-blue-700"
                      : "text-gray-900"
                  }`}
                >
                  {item.fullname}
                </p>
                <p
                  className={`text-sm ${
                    activeChat?.id === item.id
                      ? "text-blue-600"
                      : "text-gray-500"
                  } truncate max-w-[180px]`}
                >
                  {item.content}
                </p>
              </div>
            </div>
            <p
              className={`text-sm pt-4 ${
                activeChat?.id === item.id ? "text-blue-600" : "text-gray-500"
              }`}
            >
              {item.timestamp}
            </p>
          </div>
        ))}
    </div>
  );
};

export default ChatList;
