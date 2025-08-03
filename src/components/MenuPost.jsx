import { faEllipsis } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect } from "react";
import useDeletePost from "../hooks/useDeletePost";
import ModalEditPost from "./ModalEditPost";

const MenuPost = ({
  post,
  setShowMenuPost,
  showMenuPost,
  setShowModalEdit,
  showModalEdit,
}) => {
  useEffect(() => {
    const handleClickOutside = () => setShowMenuPost(null);
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  });

  const deletePostMutation = useDeletePost();
  const handleDeletePost = async () => {
    const postId = post.id;
    await deletePostMutation.mutateAsync({ postId });
    setShowMenuPost(null);
  };

  return (
    <div className="relative">
      <button
        className="cursor-pointer"
        onClick={(e) => {
          setShowMenuPost((prev) => (prev === post.id ? null : post.id));
          e.stopPropagation();
        }}
      >
        <FontAwesomeIcon icon={faEllipsis} />
      </button>

      {showMenuPost === post.id && (
        <div className="absolute right-0 mt-2 w-32 bg-white  rounded shadow-lg z-50">
          <ul>
            <li
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => setShowModalEdit(post.id)}
            >
              Edit
            </li>
            <li
              className="px-4 text-red-500 py-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => handleDeletePost()}
            >
              Delete
            </li>
          </ul>
        </div>
      )}

      {showModalEdit == post.id && (
        <ModalEditPost post={post} setShowModalEdit={setShowModalEdit} />
      )}
    </div>
  );
};

export default MenuPost;
