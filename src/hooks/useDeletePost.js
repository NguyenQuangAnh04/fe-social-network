import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePost } from "../api/postService";

export default function useDeletePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ postId }) => {
      return await deletePost(postId);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
    onError: (error) => {
      console.error("Xóa post thất bại:", error.message);
    },
  });
}
