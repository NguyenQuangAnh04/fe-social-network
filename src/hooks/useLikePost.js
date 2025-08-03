import { useMutation, useQueryClient } from "@tanstack/react-query";
import { likePost } from "../api/likeService";

export default function useLikePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ postId }) => {
      return await likePost(postId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
}
