import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { findALLComment } from "../api/commentService";
import useComment from "../hooks/useComment";
import CommentItem from "./CommentItem";

const CommentModal = ({ post, onClose, currentUser }) => {
  const [commentContent, setCommentContent] = useState("");
  const [replyContent, setReplyContent] = useState("");
  const [parentId, setParentId] = useState(null);
  const { addComment, replyComments } = useComment();

  const { isPending: isCommenting, mutate: mutateComment } = addComment;
  const { isPending: isReplying, mutate: mutateReply } = replyComments;

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);
  const handleSubmitReply = () => {
    if (!replyContent.trim() || isReplying) return;
    mutateReply(
      {
        postId: post.id,
        parentId,
        content: replyContent,
      },
      {
        onSuccess: () => {
          setReplyContent("");
          setParentId(null);
        },
      }
    );
  };

  const handleSubmitComment = () => {
    if (!commentContent.trim() || isCommenting) return;
    mutateComment(
      { postId: post.id, content: commentContent },
      {
        onSuccess: () => {
          setCommentContent("");
        },
      }
    );
  };
  const { data: comment = [] } = useQuery({
    queryKey: ["comment"],
    queryFn: async () => {
      const res = await findALLComment(post.id);
      const data = res.data;
      return data.map((comment) => ({
        id: comment.id,
        content: comment.content,
        totalComment: comment.totalComment,
        fullname: comment.fullName,
        children: comment.children,
        totalLike: comment.totalLike,
      }));
    },
  });
  const renderComments = () => {
    return comment.map((item) => (
      <div key={item.id}>
        <CommentItem
          comment={item}
          currentUser={currentUser}
          postId={post.id}
        />
        {parentId === item.id && renderReplyInput()}
      </div>
    ));
  };
  const renderReplyInput = () => (
    <div className="flex gap-2 justify-between mt-2 ml-10">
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
      />
      <button
        onClick={handleSubmitReply}
        className="cursor-pointer bg-blue-500 text-white px-3 py-1 rounded-xl"
        disabled={isReplying}
      >
        {isReplying ? <FontAwesomeIcon icon={faSpinner} spin /> : "Send"}
      </button>
    </div>
  );
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-2">
      <div className="absolute inset-0  bg-black/50"></div>

      <div className="relative bg-white max-w-[1200px] w-full h-full flex flex-col overflow-y-auto rounded shadow-lg">
        <div className="absolute right-2 text-xl" onClick={onClose}>
          X
        </div>

        <div className="flex flex-1 overflow-y-auto">
          {post.image_url?.length > 0 && (
            <div className="flex-[7] bg-black flex items-center justify-center">
              <img
                src={post.image_url}
                alt=""
                className="max-h-full object-contain"
              />
            </div>
          )}
          <div className="flex flex-col overflow-y-auto p-4 justify-between flex-[3]">
            <div>{renderComments()}</div>
            <div className="flex gap-2 mt-4 border-t pt-4">
              <img
                className="w-10 h-10 rounded-full object-cover"
                src="https://i.pinimg.com/474x/5e/e0/82/5ee082781b8c41406a2a50a0f32d6aa6.jpg"
                alt="User Avatar"
              />
              <input
                type="text"
                placeholder="Write a comment"
                className="w-full py-3 bg-[#efeef4] px-2 rounded-full focus:ring-0 focus:outline-none"
                value={commentContent}
                onChange={(e) => setCommentContent(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmitComment();
                  }
                }}
              />
              <button
                onClick={handleSubmitComment}
                className="bg-blue-500 text-white px-4 py-1 rounded-xl cursor-pointer"
                disabled={isCommenting}
              >
                {isCommenting ? (
                  <FontAwesomeIcon icon={faSpinner} spin />
                ) : (
                  "Send"
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CommentModal;
