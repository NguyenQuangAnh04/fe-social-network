import { useMutation, useQueryClient } from "@tanstack/react-query";
import { likeComment } from "../api/likeService";

export default function () {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ commentId,postId }) => {
      return await likeComment(commentId, postId);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["comment"] }),
  });
}
