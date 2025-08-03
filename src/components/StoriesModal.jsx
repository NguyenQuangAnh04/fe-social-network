import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect } from "react";

const StoriesModal = ({ stories, currentIndex, prev, next, onClose }) => {
  const story = stories[currentIndex];
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/80 z-50">
      <button
        className="absolute top-2 right-2 text-3xl text-white cursor-pointer"
        onClick={onClose}
      >
        X
      </button>

      <div className="relative w-[400px] h-[600px] bg-black">
        <button
          className="absolute left-2 top-1/2 transform -translate-y-1/2 text-white text-xl hover:text-gray-300 z-10 bg-black/50 rounded-full p-2 px-4"
          onClick={prev}
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>

        <button
          className="absolute right-2 top-1/2 transform -translate-y-1/2 text-white text-xl hover:text-gray-300 z-10 bg-black/50 rounded-full p-2 px-4"
          onClick={next}
        >
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
        <div className="absolute top-4 left-4 flex gap-2 items-center">
          <img className="w-8 h-8 rounded-full" src={story.avatar} alt="" />
          <div>
            <p className=" font-medium ">{story.username}</p>
            <p className="text-sm">1h ago</p>
          </div>
        </div>
        <img
          src={story.storyImage}
          className="w-full h-full object-cover rounded-lg"
          alt=""
        />
      </div>
    </div>
  );
};

export default StoriesModal;
