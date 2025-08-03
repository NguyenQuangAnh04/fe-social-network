import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPost, uploadPostImage } from "../api/postService";
export default function useCreatePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ content, files }) => {
      const res = await createPost(content);
      const postId = res.data.id;

      if (postId && files.length > 0) {
        await uploadPostImage(postId, files);
      }
      return postId;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },

    onError: (error) => {
      console.error("Tạo post thất bại:", error);
    },
  });
}
