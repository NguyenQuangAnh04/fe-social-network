import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editPost } from "../api/postService";

export default function useEditPost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, content }) => {
      return await editPost(id, content);
    },

    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),

    onError: (err) => {
      console.error(err.message);
    },
  });
}
