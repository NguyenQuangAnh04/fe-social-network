import api from "./axiosClient";

const follow = async (userId) => {
  return await api.post(`/follow/following/${userId}`);
};

const unFollow = async (userId) => {
  return await api.delete(`/follow/unfollow/${userId}`);
};

export { follow, unFollow };
