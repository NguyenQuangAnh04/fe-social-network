import { faUserCheck, faUserPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { follow, unFollow } from "../api/followService";
import { getPostByUser, getUsername } from "../api/postService";
import CreatePost from "../components/CreatePost";
import Header from "../components/Header";
import PostCard from "../components/PostCard";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { name } = useParams();
  const [login, setLogin] = useState(true);
  const [isActiveCreatPost, setIsActiveCreatPost] = useState(false);
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const isOwnProfile = currentUser.username === name;
  const [showMenuPost, setShowMenuPost] = useState(null);
  const [showModalEdit, setShowModalEdit] = useState(null);

  const [isFollowing, setIsFollowing] = useState(false);
  const { data: profileData = [] } = useQuery({
    queryKey: ["profile", name],
    queryFn: async () => {
      if (isOwnProfile) {
        setIsActiveCreatPost(true);
        setLogin(false);
        return await getPostByUser();
      } else {
        setIsActiveCreatPost(false);
        setLogin(true);
        return await getUsername(name);
      }
    },
    enabled: !!name ,
    staleTime: 2 * 60 * 1000,
  });
  const posts =
    profileData?.data?.posts.map((post) => ({
      id: post.id,
      fullname: post.fullName,
      image_url: post.image_url ? [post.image_url] : [],
      content: post.content,
      created_at: post.timeAgo,
      userId: post.userId,
      likes:
        post.likeDTOList.map((like) => ({
          userId: like.userId,
          username: like.fullName,
        })) || [],
      totalLike: post.totalLike,
      totalComment: post.totalComment,
    })) || [];
  const infoUser = profileData?.data?.user || {};
  useEffect(() => {
    setIsFollowing(infoUser.isFollowing);
  }, [infoUser.isFollowing]);

  const handleFollow = async () => {
    try {
      if (isFollowing) {
        // Unfollow
        setIsFollowing(false);
        await unFollow(infoUser.id);
      } else {
        // Follow
        setIsFollowing(true);
        await follow(infoUser.id);
      }
    } catch (err) {
      console.error(err.message);
      setIsFollowing(!isFollowing);
    }
  };
  console.log(isFollowing);
  const renderFollowButton = () => {
    if (isFollowing) {
      return (
        <button
          onClick={handleFollow}
          className="bg-gray-500 px-6 py-2 text-white rounded-xl hover:bg-red-400 cursor-pointer flex gap-2 items-center transition-colors"
        >
          <FontAwesomeIcon icon={faUserCheck} className="text-sm" />
          <p>Following</p>
        </button>
      );
    } else {
      return (
        <button
          onClick={handleFollow}
          className="bg-blue-500 px-6 py-2 text-white rounded-xl hover:bg-blue-400 cursor-pointer flex gap-2 items-center transition-colors"
        >
          <FontAwesomeIcon icon={faUserPlus} className="text-sm" />
          <p>Follow</p>
        </button>
      );
    }
  };
  return (
    <div className="flex flex-col">
      <Header />
      <div className="flex justify-center items-center mt-20 ">
        <div className="flex gap-6 justify-between items-center">
          <img
            className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full object-cover"
            src="https://i.pinimg.com/474x/5e/e0/82/5ee082781b8c41406a2a50a0f32d6aa6.jpg"
            alt="User Avatar"
          />
          <div>
            {login ? (
              <div className="flex flex-col sm:flex-row justify-between gap-4 items-center">
                {renderFollowButton()}
                {isFollowing && (
                  <button
                    onClick={() =>
                      navigate("/message", {
                        state: {
                          userId: infoUser.id,
                          fullName: infoUser.fullName,
                        },
                      })
                    }
                    className="bg-blue-500 px-10 py-2 text-white rounded-xl hover:bg-blue-400 cursor-pointer"
                  >
                    Message
                  </button>
                )}
              </div>
            ) : (
              ""
            )}
            <div className="flex  gap-5 mt-3">
              <div className="flex gap-3">
                <p className="font-semibold">{posts?.length}</p>
                <span className="text-gray-500">posts</span>
              </div>
              {/* <div className="flex gap-3">
                <p className="font-semibold">4,396</p>
                <span className="text-gray-500">following</span>
              </div>
              <div className="flex gap-3">
                <p className="font-semibold">4,434</p>
                <span className="text-gray-500">follower</span>
              </div> */}
            </div>
            <div className="mt-2">
              <p>{infoUser.fullName}</p>
            </div>
          </div>
        </div>
      </div>
      <div className=" mx-auto mt-10 px-4 max-w-[780px] w-full">
        {isActiveCreatPost && (
          <div className="flex justify-center">
            <CreatePost />
          </div>
        )}
        <div className="w-full sm:w-[780px] max-w-[780px] ">
          {posts.length > 0 ? (
            posts.map((item, index) => (
              <PostCard
                post={item}
                setShowMenuPost={setShowMenuPost}
                showMenuPost={showMenuPost}
                setShowModalEdit={setShowModalEdit}
                showModalEdit={showModalEdit}
                key={index}
              />
            ))
          ) : (
            <div className="flex items-center justify-center">
              <p>Chưa có bài viết</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
