import {
  faBookmark,
  faComment,
  faPaperPlane,
} from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import CommentModal from "./CommentModal";
import LikeBtn from "./LikeBtn";
import MenuPost from "./MenuPost";
import PostImage from "./PostImage";

const PostCard = ({
  post,
  showMenuPost,
  setShowMenuPost,
  setCommentParent,
  setShowModalEdit,
  showModalEdit,
}) => {
  const [showModal, setShowModal] = useState(false);
  const { currentUser } = useAuth();
  return (
    <div className="flex flex-col w-full shadow rounded mb-2 p-2  max-w-[780px] max-h-[620px] h-full bg-white mt-4  border-b border-gray-200 ">
      <div className="flex justify-between">
        <div className="flex gap-2 p-3 items-center">
          <img
            className="w-10 h-10 rounded-full object-cover"
            src="https://i.pinimg.com/474x/5e/e0/82/5ee082781b8c41406a2a50a0f32d6aa6.jpg"
            alt="User Avatar"
          />
          <div>
            <h2>{post?.fullname}</h2>
            <p>{post.created_at}</p>
          </div>
        </div>
        {currentUser?.id === post.userId && (
          <MenuPost
            post={post}
            setShowModalEdit={setShowModalEdit}
            showModalEdit={showModalEdit}
            setShowMenuPost={setShowMenuPost}
            showMenuPost={showMenuPost}
          />
        )}
      </div>

      <div className="flex flex-col px-4 ">
        <div className="py-2 ">
          {post.image_url.length > 0 && <PostImage images={post.image_url} />}
        </div>

        <div className="flex justify-between items-center">
          <p className="text-sm md:text-[15px]">{post.content}</p>
          {/* <button className="text-2xl cursor-pointer">
            <FontAwesomeIcon icon={faBookmark} className="text-xl" />
          </button> */}
        </div>
        <ul className="flex gap-3 ">
          <li className="text-2xl cursor-pointer">
            <LikeBtn likes={post.likes} postId={post.id} />{" "}
          </li>
          <li
            className="text-2xl cursor-pointer text-gray-500"
            onClick={() => setShowModal(true)}
          >
            <FontAwesomeIcon icon={faComment} className="text-xl" />
          </li>
          <li className="text-2xl cursor-pointer text-gray-500">
            <FontAwesomeIcon icon={faPaperPlane} className="text-xl" />
          </li>
        </ul>
      </div>
      {post.totalLike > 0 && (
        <p className="text-sm px-4 font-semibold">
          {post.totalLike} lượt thích
        </p>
      )}
      <p className="text-gray-400 px-4 mb-2">
        View all {post.totalComment} comments
      </p>
      {showModal && (
        <CommentModal
          post={post}
          currentUser={currentUser}
          onClose={() => setShowModal(false)}
          setCommentParent={setCommentParent}
        />
      )}
    </div>
  );
};

export default PostCard;
