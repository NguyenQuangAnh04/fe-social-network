import { useMutation, useQueryClient } from "@tanstack/react-query";
import { newComment, replyComment } from "../api/commentService";

export default function useComment() {
  const queryClient = useQueryClient();
  const addComment = useMutation({
    mutationFn: async ({ postId, content }) => {
      return await newComment(postId, content);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comment"] });
    },
    onError: (error) => console.error(error.message),
  });

  const replyComments = useMutation({
    mutationFn: async ({ postId, parentId, content }) => {
      return await replyComment(postId, parentId, content);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comment"] });
    },
    onError: (err) => console.error(err.message),
  });

  return { addComment, replyComments };
}
