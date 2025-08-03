import { useEffect, useRef, useState } from "react";
import useEditPost from "../hooks/useEditPost";

const ModalEditPost = ({ post, setShowModalEdit }) => {
  const editPostMutation = useEditPost();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const editorRef = useRef(null);
  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.innerText = post.content || "";
    }
  }, [post.content]);
  const handleSubmit = async () => {
    const text = editorRef.current.innerText.trim();
    if (!text) {
      alert("Vui lòng nhập nội dung bài viết");
      setIsSubmitting(false);
      return;
    }
    setIsSubmitting(true);
    await editPostMutation.mutateAsync({
      id: post.id,
      content: text,
    });
    setShowModalEdit(null);
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0  flex justify-center items-center z-50 bg-black/40 ">
      <div className="relative w-full max-w-[780px]  p-5 bg-white rounded shadow max-h-[90vh] overflow-y-auto flex flex-col justify-between">
        <button
          className="absolute right-1 w-6 h-6 rounded-full bg-black text-white cursor-pointer "
          onClick={() => setShowModalEdit(null)}
        >
          X
        </button>
        <h2 className="text-2xl text-center ">Chỉnh sửa bài viết</h2>

        <div className="flex items-center gap-2 mb-4">
          <img
            className="hidden sm:block h-10 w-10 rounded-full"
            src="https://i.pinimg.com/474x/5e/e0/82/5ee082781b8c41406a2a50a0f32d6aa6.jpg"
            alt=""
          />
          <p>{post.fullname}</p>
        </div>
        <div className="flex flex-col justify-center ">
          <div
            ref={editorRef}
            contentEditable="true"
            className="focus:ring-0 focus:outline-none text-editor empty:before:content-[attr(placeholder)] empty:before:text-gray-400"
            placeholder="Nhập nội dung bài viết..."
          ></div>
          <div className="relative">
            <button className="absolute left-2"></button>
            <img src={post.image_url} className="" alt="" />
          </div>
        </div>
        <button
          disabled={isSubmitting}
          className={`w-full flex justify-center items-center text-white py-2 mt-2 rounded transition
            ${
              isSubmitting
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-400 hover:scale-105"
            }
        `}
          type="submit"
          onClick={handleSubmit}
        >
          Lưu
        </button>
      </div>
    </div>
  );
};

export default ModalEditPost;
