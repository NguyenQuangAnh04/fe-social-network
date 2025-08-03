import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom"; // <-- thêm useNavigate
import { getConversations } from "../api/messageService";
import ChatBox from "../components/ChatBox";
import ChatList from "../components/ChatList";
import { House } from "lucide-react";

const ChatPage = () => {
  const navigate = useNavigate(); // <-- khởi tạo navigate

  const { data: message = [] } = useQuery({
    queryKey: ["conversations"],
    queryFn: async () => {
      const response = await getConversations();
      const data = response.data;
      return data.map((message) => ({
        id: message.id,
        content: message.content,
        fullname: message.fullName,
      }));
    },
  });

  const [activeChat, setActiveChat] = useState(null);
  const location = useLocation();
  const userId = location.state?.userId;
  const fullName = location.state?.fullName;

  const [isMobileView, setIsMobileView] = useState(false);
  const [showChatOnMobile, setShowChatOnMobile] = useState(false);

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobileView(window.innerWidth < 768);
    };
    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);
    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  const handleChatSelect = (chat) => {
    setActiveChat(chat);
    if (isMobileView) {
      setShowChatOnMobile(true);
    }
  };

  const handleBackToList = () => {
    setShowChatOnMobile(false);
  };

  const handleBackHome = () => {
    navigate("/"); // <-- quay về Home
  };

  useEffect(() => {
    if (message.length > 0) {
      if (userId) {
        const found = message.find((m) => m.id === userId);
        if (found) {
          setActiveChat(found);
          if (isMobileView) {
            setShowChatOnMobile(true);
          }
        } else {
          setActiveChat({ id: userId, fullname: fullName, content: "" });
          if (isMobileView) {
            setShowChatOnMobile(true);
          }
        }
      }
    } else if (!activeChat) setActiveChat(message[0]);
  }, [message, activeChat, userId, fullName, isMobileView]);

  return (
    <div className="h-screen overflow-hidden flex flex-col bg-gray-50">
      <div className="flex flex-grow relative">
        <div
          className={`${
            isMobileView
              ? "absolute inset-0 z-10 transition-transform duration-300 bg-white"
              : "relative"
          } 
          ${
            isMobileView && showChatOnMobile
              ? "transform -translate-x-full"
              : "transform translate-x-0"
          }`}
        >
          <button
            onClick={handleBackHome}
            className="absolute bottom-10 left-0 z-30 p-2 bg-white rounded-full shadow-md hover:bg-gray-100"
          >
           <House/>
          </button>
          <ChatList
            message={message}
            activeChat={activeChat}
            setActiveChat={handleChatSelect}
          />
        </div>

        <div
          className={`flex-grow relative ${
            isMobileView
              ? "absolute inset-0 z-20 transition-transform duration-300 "
              : ""
          } ${
            isMobileView && !showChatOnMobile
              ? "transform translate-x-full"
              : "transform translate-x-0"
          }`}
        >
          {isMobileView && showChatOnMobile && (
            <>
              {/* Nút quay lại danh sách */}
              <button
                onClick={handleBackToList}
                className="absolute top-4 left-4 z-30 p-2 bg-white rounded-full shadow-md hover:bg-gray-100"
              >
                <svg
                  className="w-5 h-5 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
            </>
          )}

          <ChatBox activeChat={activeChat} />
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
