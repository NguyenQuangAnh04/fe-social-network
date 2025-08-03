import api from "./axiosClient";

const newComment = (postId, content) => {
  return api.post("/comment/create", { postId, content });
};

const replyComment = (postId, CommentId, content) => {
  return api.post("/comment/reply", {
    postId,
    id: CommentId,
    content,
  });
};

const showReplies = (parentId, postId) => {
  return api.get(`/comment/show-reply-comment/${parentId}/${postId}`);
};

const findALLComment = (postId) => {
  return api.get(`/comment/${postId}`);
};
export { findALLComment, newComment, replyComment, showReplies };
