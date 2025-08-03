import { useState } from "react";
import ModalCreatePost from "./ModalCreatePost";

const CreatePost = ({ refreshPosts }) => {
  const [showModalCreatePost, setShowModalCreatePost] = useState(false);

  return (
    <div className="bg-white  w-[780px] mt-4 rounded-xl">
      <div className="flex gap-3  py-4 items-center">
        <img
          className="w-10 h-10 rounded-full object-cover"
          src="https://i.pinimg.com/474x/5e/e0/82/5ee082781b8c41406a2a50a0f32d6aa6.jpg"
          alt="User Avatar"
        />
        <input
          type="text"
          className="w-full bg-[#efeef4] rounded-2xl px-4 py-2 focus:outline-none"
          placeholder="Quang Anh, bạn đang nghĩ gì thế?"
          onClick={() => setShowModalCreatePost(!showModalCreatePost)}
        />
      </div>
      {showModalCreatePost && (
        <ModalCreatePost
          onClose={() => setShowModalCreatePost(!showModalCreatePost)}
          refreshPosts={refreshPosts}
        />
      )}
    </div>
  );
};

export default CreatePost;
