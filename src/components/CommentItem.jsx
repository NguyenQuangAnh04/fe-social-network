import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import { likeByUser } from "../api/likeService";
import useComment from "../hooks/useComment";
import useLikeComment from "../hooks/useLikeComment";

const CommentItem = ({
  comment,
  currentUser,
  like,
  isReply = false,
  postId,
}) => {
  const [showChildren, setShowChildren] = useState(false);
  const [likeForUser, setLikeForUser] = useState([]);
  const [replyContent, setReplyContent] = useState("");
  const [isReplying, setIsReplying] = useState(false);
  const { replyComments } = useComment();
  const { isPending, mutate: mutateReply } = replyComments;
  const { mutate: mutateLikeComment } = useLikeComment();
  const [localLiked, setLocalLiked] = useState([]);

  const handleSubmitReply = () => {
    if (!replyContent.trim() || isPending) return;
    mutateReply(
      {
        postId: postId,
        parentId: comment.id,
        content: replyContent,
      },
      {
        onSuccess: () => {
          setReplyContent("");
          setIsReplying(false);
        },
      }
    );
  };
  const renderChildren = () => {
    if (
      !showChildren ||
      !Array.isArray(comment.children) ||
      comment.children.length === 0
    ) {
      return null;
    }
    return comment.children.map((child) => (
      <CommentItem
        key={child.id}
        comment={child}
        currentUser={currentUser}
        like={like}
        isReply={true}
        postId={postId}
      />
    ));
  };

  useEffect(() => {
    const hasLike = async () => {
      try {
        const response = await likeByUser();
        setLikeForUser(response.data);
      } catch (err) {
        console.error(err.message);
      }
    };
    hasLike();
  }, []);
  const handleLike = (commentId) => {
    const isLiked =
      likeForUser.includes(commentId) || localLiked.includes(commentId);
    mutateLikeComment(
      { commentId },
      {
        onSuccess: () => {
          if (isLiked) {
            setLocalLiked((prev) => prev.filter((item) => item !== commentId));
          } else {
            setLocalLiked((prev) => [...prev, commentId]);
          }
        },
      }
    );
  };

  const hasLiked =
    likeForUser.includes(comment.id) || localLiked.includes(comment.id);
  const renderReplyInput = () => {
    if (!isReplying) return null;
    return (
      <div className="flex gap-2 justify-between mt-2">
        <input
          className="bg-[#efeef4] w-full rounded-xl py-2 px-1 focus:ring-0 focus:outline-none"
          type="text"
          value={replyContent}
          onChange={(e) => setReplyContent(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmitReply();
            }
          }}
          autoFocus
          placeholder={`Trả lời ${comment.fullName || comment.fullname}...`}
        />
        <button
          onClick={handleSubmitReply}
          className="cursor-pointer bg-blue-500 text-white px-3 py-1 rounded-xl"
          disabled={isPending}
        >
          {isPending ? <FontAwesomeIcon icon={faSpinner} spin /> : "Gửi"}
        </button>
      </div>
    );
  };
  return (
    <div className={`flex gap-2 mt-2 ${isReply ? "ml-10" : ""}`}>
      <img
        className="w-8 h-8 rounded-full object-cover"
        src="https://i.pinimg.com/474x/5e/e0/82/5ee082781b8c41406a2a50a0f32d6aa6.jpg"
        alt="User Avatar"
      />
      <div className="w-full">
        <div className="bg-[#f0f0f0] rounded-2xl px-3 py-1">
          <h3 className="font-semibold">
            {comment.fullname || comment.fullName}
          </h3>
          <p>{comment.content}</p>
        </div>
        <div className="flex gap-2 text-xs text-gray-500 mt-1">
          <p>{comment.timeAgo || comment.create_at || "just now"}</p>
          <button
            className={`cursor-pointer font-semibold flex gap-2 ${
              hasLiked ? "text-blue-500" : ""
            }`}
            onClick={() => handleLike(comment.id)}
          >
            {comment.totalLike > 0 && <p>{comment.totalLike}</p>}
            Like
          </button>
          <button
            className="font-semibold cursor-pointer"
            onClick={() => {
              setIsReplying((prev) => !prev);
            }}
          >
            Reply
          </button>
        </div>
        {comment.totalComment > 0 && (
          <button
            className="cursor-pointer font-semibold text-sm text-gray-600 hover:underline"
            onClick={() => setShowChildren((prev) => !prev)}
          >
            {showChildren
              ? "Ẩn phản hồi"
              : `Xem ${comment.totalComment} phản hồi`}
          </button>
        )}
        {renderChildren()}
        {renderReplyInput()}
      </div>
    </div>
  );
};

export default CommentItem;
