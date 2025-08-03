import api from "./axiosClient";

const getPosts = () => {
  return api.get("/post");
};

const createPost = (content, postId) => {
  return api.post("/post/create", { content, postId });
};

const uploadPostImage = (postId, files) => {
  const formData = new FormData();
  formData.append("file", files[0]);
  return api.post(`/upload/post/${postId}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

const getPostByUser = () => {
  return api.get("/post/user");
};

const getUsername = (username) => {
  return api.get("/post/user/search", { params: { name: username } });
};

const deletePost = (postId) => {
  return api.delete(`/post/delete/${postId}`);
};

const editPost = (id, content) => {
  return api.post("/post/edit", {
    id,
    content,
  });
};
export {
  createPost,
  deletePost,
  editPost,
  getPostByUser,
  getPosts,
  getUsername,
  uploadPostImage,
};
