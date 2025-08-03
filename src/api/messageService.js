import api from "./axiosClient";

const getConversations = () => {
  return api.get("/message/conversations");
};

const getHistoryMessageBetweenTwoUser = (userId) => {
  return api.get(`/message/history-message/${userId}`);
};
export { getConversations, getHistoryMessageBetweenTwoUser };
