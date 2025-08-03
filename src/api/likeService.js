import api from "./axiosClient";

const likePost = async (postId) => {
  try {
    await api.post(`/like/post/${postId}`);
  } catch (err) {
    console.log(err.message);
  }
};

const unLikePost = async (postId) => {
  try {
    await api.delete(`/like/unlike/${postId}`);
  } catch (err) {
    console.log(err.message);
  }
};
const findAll = () => {
  return api.get("/like");
};

const likeComment = async (commentId) => {
  return await api.post(`/like/comment/${commentId}`);
};

const likeByUser = async () => {
  return await api.get("/like/likeByUser");
};
export { findAll, likeComment, likePost, unLikePost, likeByUser };
