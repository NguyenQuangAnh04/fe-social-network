import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

const SOCKET_URL = "http://localhost:8080/ws";

let stompClient = null;

/**
 * @param {number} userId -ID của người dùng hiện tại để đăng ký vào topic.
 * @param {function} onMessageReceived -Callback được gọi khi có tin nhắn mới
 */

export const connectSocket = (userId, onMessageReceived) => {
  if (stompClient && stompClient.active) {
    console.log("WebSocket is already connected.");
    return;
  }

  const client = new Client({
    webSocketFactory: () => new SockJS(SOCKET_URL),
    reconnectDelay: 5000,
    onConnect: () => {
      console.log("Connected to WebSocket!");
      client.subscribe(`/topic/app/${userId}`, (message) => {
        onMessageReceived(JSON.parse(message.body));
      });
    },

    onStompError: (frame) => {
      console.error("Broker reported error: " + frame.headers["message"]);
      console.error("Additional details: " + frame.body);
    },
  });
  client.activate();
  stompClient = client;
};

/**
 * Gửi tin nhắn tới server.
 * @param {object} messageDTO - Đối tượng tin nhắn khớp với MessageDTO
 */

export const sendMessage = (messageDTO) => {
  if (stompClient && stompClient.active) {
    stompClient.publish({
      destination: "/app/chat/send",
      body: JSON.stringify(messageDTO),
    });
  } else {
    console.log("Cannot send message, STOMP clients is not connected.");
  }
};

export const disconnectSocket = () => {
  if (stompClient) {
    stompClient.deactivate();
    stompClient = null;
    console.log("Disconnected WebSocket.");
  }
};
