import { faImage } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useRef, useState } from "react";
import useCreatePost from "../hooks/useCreatePost";

const ModalCreatePost = ({ onClose }) => {
  const [showImages, setShowImages] = useState([]);
  const [files, setFiles] = useState([]);
  const [content, setContent] = useState("");
  const { mutateAsync, isPending } = useCreatePost();
  const isDisabled = isPending || !content.trim();

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);
  const ref = useRef();
  const handleImageChange = (e) => {
    const newFiles = e.target.files[0];
    if (newFiles) {
      setFiles([newFiles]);
      setShowImages([URL.createObjectURL(newFiles)]);
    }
  };

  const handleRemoveImage = (index) => {
    setShowImages((prev) => prev.filter((_, i) => i !== index));
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const submit = async () => {
    try {
      await mutateAsync({ content, files }); //Gọi mutation
      onClose();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center ">
      <div className="bg-black/50 absolute inset-0 " onClick={onClose}></div>
      <div className=" bg-white relative  max-w-[600px] w-full rounded-xl h-auto">
        <div className="border-b border-b-gray-400 flex items-center justify-center py-5 font-semibold text-2xl">
          <h1>Create Post</h1>
        </div>

        <div className="flex flex-col px-2 mt-2 ">
          <div className="flex gap-2 items-center ">
            <img
              className="w-10 h-10 rounded-full object-cover"
              src="https://i.pinimg.com/474x/5e/e0/82/5ee082781b8c41406a2a50a0f32d6aa6.jpg"
              alt="User Avatar"
            />
            <div>
              <p>Nguyễn Quang Anh</p>
            </div>
          </div>
          <textarea
            type="text"
            name=""
            id=""
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Quang Anh, bạn đang nghĩ gì thế"
            className="w-full focus:ring-0 focus:outline-none h-32 resize-none mt-2 placeholder:text-2xl"
          />
          <div className="px-2">
            <input
              className="hidden"
              type="file"
              ref={ref}
              multiple
              onChange={handleImageChange}
              name=""
              id="fileInput"
            />
            <label htmlFor="fileInput" className="cursor-pointer">
              <FontAwesomeIcon
                icon={faImage}
                className="text-2xl text-green-400 mb-2"
              />
            </label>
          </div>
          <div className="flex gap-2 mb-2">
            {showImages.map((image, index) => (
              <div className="relative" key={image}>
                <img
                  src={image}
                  alt=""
                  key={index}
                  className="w-20 h-20 rounded-xl "
                />
                <button
                  className="bg-black h-5 w-5 rounded-full absolute right-1 top-1 text-white cursor-pointer"
                  onClick={() => handleRemoveImage(index)}
                >
                  X
                </button>
              </div>
            ))}
          </div>
          <button
            className={`text-white flex items-center justify-center gap-2 py-2 rounded-xl mb-2 
                ${
                  isDisabled
                    ? "bg-blue-300 cursor-not-allowed"
                    : "bg-blue-500 hover:bg-blue-400"
                }`}
            onClick={() => submit()}
            disabled={isDisabled}
          >
            {isPending && (
              <svg
                className="animate-spin h-5 w-5 text-white"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8z"
                ></path>
              </svg>
            )}
            {isPending ? "Posting..." : "Post"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalCreatePost;
