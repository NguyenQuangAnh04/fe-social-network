import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { getPosts } from "../api/postService";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";

const Feed = () => {
  const {
    data: posts = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const response = await getPosts();
      const data = response.data;
      return data.map((post) => ({
        id: post.id,
        fullname: post.fullName,
        image_url: post.image_url ? [post.image_url] : [],
        content: post.content,
        created_at: post.timeAgo,
        userId: post.userId,
        likes: post.likeDTOList.map((like) => ({
          userId: like.userId,
          username: like.fullName,
        })),
        totalLike: post.totalLike,
        totalComment: post.totalComment,
      }));
    },
  });

  const [showMenuPost, setShowMenuPost] = useState(null);
  const [showModalEdit, setShowModalEdit] = useState(null);
  return (
    <div className="flex flex-col justify-center w-full">
      {isLoading ? (
        <div className="w-full text-center py-8">
          <p className="text-lg">Đang tải...</p>
        </div>
      ) : (
        <div className="w-full mx-auto">
          {/* <div className="flex justify-center">
            <Stories />
          </div> */}
          <div className="flex justify-center mt-20 ">
            <CreatePost />
          </div>
          <div className="flex flex-col items-center">
            {posts.map((item) => (
              <PostCard
                setShowMenuPost={setShowMenuPost}
                showMenuPost={showMenuPost}
                setShowModalEdit={setShowModalEdit}
                
                showModalEdit={showModalEdit}
                key={item.id}
                post={item}
              />
            ))}
          </div>
        </div>
      )}
      {isError && (
        <div>
          <p className="text-red-500">{error}</p>
        </div>
      )}
    </div>
  );
};

export default Feed;
