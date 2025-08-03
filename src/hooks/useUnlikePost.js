import { useMutation, useQueryClient } from "@tanstack/react-query";
import { unLikePost } from "../api/likeService";

export default function useUnLikePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ postId }) => {
      return await unLikePost(postId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
}
