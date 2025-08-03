import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { getConversations } from "../api/messageService";
import ChatBox from "../components/ChatBox";
import ChatList from "../components/ChatList";

const ChatPage = () => {
  const {
    data: message = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["conversations"],
    queryFn: async () => {
      const respose = await getConversations();
      const data = respose.data;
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
  useEffect(() => {
    if (message.length > 0) {
      if (userId) {
        const found = message.find((m) => m.id === userId);
        if (found) {
          setActiveChat(found);
        } else {
          setActiveChat({
            id: userId,
            fullname: fullName,
            content: "",
          });
        }
      }
    } else if (!activeChat) setActiveChat(message[0]);
  }, [message, activeChat, userId, fullName]);
  return (
    <div className="h-screen overflow-hidden flex flex-col ">
      {isLoading ? (
        <p>Đang tải</p>
      ) : (
        <div className="flex flex-grow">
          <ChatList
            message={message}
            activeChat={activeChat}
            setActiveChat={setActiveChat}
          />
          <ChatBox activeChat={activeChat} />
        </div>
      )}
      {isError && (
        <div>
          <p className="text-red-500">{error}</p>
        </div>
      )}
    </div>
  );
};

export default ChatPage;
