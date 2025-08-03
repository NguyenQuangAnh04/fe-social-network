import {
  faImage,
  faInfoCircle,
  faPaperPlane,
  faPhone,
  faSmile,
  faVideo,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useRef, useState } from "react";
import { getHistoryMessageBetweenTwoUser } from "../api/messageService";
import { useAuth } from "../context/AuthContext";

import {
  connectSocket,
  disconnectSocket,
  sendMessage,
} from "../websocket/chatSocket";

const ChatBox = ({ activeChat }) => {
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState("");
  const messagesContainerRef = useRef();
  const { currentUser } = useAuth();
  useEffect(() => {
    const observer = new MutationObserver(() => {
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight;
    });

    observer.observe(messagesContainerRef.current, {
      childList: true,
    });

    return () => observer.disconnect();
  }, []);

  // const [currentUser, setCurrentUser] = useState(null);
  const [isConnecting, setIsConnecting] = useState(true); // <-- Thêm state này
  // useEffect(() => {
  //   const getInfor = async () => {
  //     const res = await getInforUser();
  //     setCurrentUser(res.data);
  //   };
  //   getInfor();
  // }, []);
  useEffect(() => {
    if (currentUser && currentUser.id) {
      const handleNewMessage = (receivedMessage) => {
        const newMessage = {
          id: receivedMessage.id,
          content: receivedMessage.content,
          fromMe: receivedMessage.senderId === currentUser.id,
          timestamp: receivedMessage.timeStamp,
        };
        setMessages((prev) => [...prev, newMessage]);
      };
      connectSocket(currentUser.id, handleNewMessage);
      setIsConnecting(false);
    }
    return () => {
      disconnectSocket();
      setIsConnecting(true);
    };
  }, [currentUser]);

  const handleSendMessage = () => {
    if (!messageText.trim() || !currentUser || !activeChat) return;
    const messageDTO = {
      userId1: currentUser.id,
      userId2: activeChat.id,
      content: messageText,
    };

    sendMessage(messageDTO);
    setMessageText("");
  };

  useEffect(() => {
    const getHistory = async () => {
      if (activeChat?.id) {
        const response = await getHistoryMessageBetweenTwoUser(activeChat.id);
        const history = response.data.map((item) => ({
          id: item.id,
          content: item.content,
          fromMe: item.senderId === currentUser.id,
        }));
        setMessages(history);
      } else {
        setMessages([]);
      }
    };
    getHistory();
  }, [activeChat?.id, currentUser]);
  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  return (
    <div className="w-full h-full flex flex-col bg-white overflow-hidden ">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-200 bg-white shadow-sm">
        <div className="flex gap-3 items-center justify-between">
          <div className="flex gap-3 items-center">
            <div className="relative">
              <img className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">
                {activeChat?.fullname}
              </p>
              {/* <p
                className={`text-sm ${
                  activeChat.isOnline ? "text-green-500" : "text-gray-500"
                }`}
              >
                {activeChat.isOnline ? "Online" : "Offline"}
              </p> */}
            </div>
          </div>
          <div className="flex gap-4 text-gray-600">
            <button className="hover:text-blue-500 transition-colors duration-200 p-2 hover:bg-blue-50 rounded-full">
              <FontAwesomeIcon icon={faPhone} size="lg" />
            </button>
            <button className="hover:text-blue-500 transition-colors duration-200 p-2 hover:bg-blue-50 rounded-full">
              <FontAwesomeIcon icon={faVideo} size="lg" />
            </button>
            <button className="hover:text-blue-500 transition-colors duration-200 p-2 hover:bg-blue-50 rounded-full">
              <FontAwesomeIcon icon={faInfoCircle} size="lg" />
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div
        ref={messagesContainerRef}
        className="h-0 flex-grow overflow-y-auto px-4 py-4 bg-gray-50 space-y-3 "
      >
        {messages.map((msg) => (
          <div
            className={`flex ${msg.fromMe ? "justify-end" : "justify-start"}`}
            key={msg.id}
          >
            <div className={`max-w-xs lg:max-w-md`}>
              <div
                className={`${
                  msg.fromMe
                    ? "bg-blue-500 text-white rounded-l-xl rounded-tr-xl"
                    : "bg-white text-gray-800 rounded-r-xl rounded-tl-xl shadow-sm border border-gray-100"
                } px-4 py-2 break-words`}
              >
                <p className="text-sm leading-relaxed">{msg.content}</p>
              </div>
              <div
                className={`mt-1 ${msg.fromMe ? "text-right" : "text-left"}`}
              >
                <span className="text-xs text-gray-500">
                  {new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="px-4 py-3 bg-white border-t border-gray-200">
        <div className="flex gap-3 items-center">
          <div className="flex gap-3">
            <label className="cursor-pointer hover:text-blue-500 transition-colors duration-200 p-2 hover:bg-blue-50 rounded-full">
              <input type="file" className="hidden" accept="image/*" />
              <FontAwesomeIcon
                icon={faImage}
                className="text-lg text-gray-500"
              />
            </label>
            <button className="hover:text-blue-500 transition-colors duration-200 p-2 hover:bg-blue-50 rounded-full">
              <FontAwesomeIcon
                icon={faSmile}
                className="text-lg text-gray-500"
              />
            </button>
          </div>

          <div className="flex-1 relative">
            <input
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              className="w-full px-4 py-2 bg-gray-100 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            />
          </div>

          <button
            onClick={handleSendMessage}
            disabled={!messageText.trim()}
            className={`p-3 rounded-full transition-all duration-200 ${
              messageText.trim()
                ? "bg-blue-500 hover:bg-blue-600 text-white shadow-md hover:shadow-lg transform hover:scale-105"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            <FontAwesomeIcon icon={faPaperPlane} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBox;
