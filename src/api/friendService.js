import api from "./axiosClient";

const findByName = async (name) => {
  return await api.get("/friend/findByName", { params: { name: name } });
};

const send = async (userId) => {
  return await api.post(`/friend/sender/${userId}`);
};

const reject = async (userId) => {
  return await api.post(`/friend/rejected/${userId}`);
};

const accept = async (userId) => {
  return await api.post(`/friend/accepted/${userId}`);
};
export { accept, findByName, reject, send };
