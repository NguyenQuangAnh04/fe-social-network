import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import StoriesModal from "./StoriesModal";

const Stories = () => {
  const dataStories = [
    {
      id: 1,
      username: "Anna",
      avatar: "https://randomuser.me/api/portraits/women/1.jpg",
      storyImage: "https://picsum.photos/200/300?random=1",
    },
    {
      id: 2,
      username: "Bob",
      avatar: "https://randomuser.me/api/portraits/men/2.jpg",
      storyImage: "https://picsum.photos/200/300?random=2",
    },
    {
      id: 3,
      username: "Charlie",
      avatar: "https://randomuser.me/api/portraits/men/3.jpg",
      storyImage: "https://picsum.photos/200/300?random=3",
    },
    {
      id: 4,
      username: "Daisy",
      avatar: "https://randomuser.me/api/portraits/women/4.jpg",
      storyImage: "https://picsum.photos/200/300?random=4",
    },
    {
      id: 5,
      username: "Ethan",
      avatar: "https://randomuser.me/api/portraits/men/5.jpg",
      storyImage: "https://picsum.photos/200/300?random=5",
    },
    {
      id: 7,
      username: "Ethan",
      avatar: "https://randomuser.me/api/portraits/men/5.jpg",
      storyImage: "https://picsum.photos/200/300?random=5",
    },
    {
      id: 7,
      username: "George",
      avatar: "https://randomuser.me/api/portraits/men/7.jpg",
      storyImage: "https://picsum.photos/200/300?random=7",
    },
    {
      id: 8,
      username: "Hannah",
      avatar: "https://randomuser.me/api/portraits/women/8.jpg",
      storyImage: "https://picsum.photos/200/300?random=8",
    },
    {
      id: 9,
      username: "Ian",
      avatar: "https://randomuser.me/api/portraits/men/9.jpg",
      storyImage: "https://picsum.photos/200/300?random=9",
    },
  ];
  const [showModal, setShowModal] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(1);
  const [startIndex, setStartIndex] = useState(0);

  const windowSize = 6;
  const step = 2;
  const maxStartIndex = dataStories.length - windowSize;
  const next = () => {
    setStartIndex((prev) =>
      prev + step < maxStartIndex ? prev + step : maxStartIndex
    );
  };
  const itemWidth = 130;
  const prev = () => {
    setStartIndex((prev) => (prev - step < 0 ? 0 : prev - step));
  };

  const visibleStories = dataStories.slice(startIndex, startIndex + windowSize);
  const handleOpenModal = (index) => {
    setCurrentIndex(index + startIndex);
    setShowModal(true);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % dataStories.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? dataStories.length - 1 : prev - 1));
  };
  return (
    <div className="relative overflow-hidden mt-14 ">
      {startIndex > 0 && (
        <button
          onClick={prev}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full z-10"
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>
      )}
      {startIndex < maxStartIndex && (
        <button
          onClick={next}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full z-10"
        >
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      )}
      <div
        className="flex gap-3 relative transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${startIndex * itemWidth}px)` }}
      >
        {visibleStories.map((item, index) => (
          <div
            onClick={() => handleOpenModal(index)}
            key={index}
            className="relative w-[120px] h-[200px] rounded-xl overflow-hidden shrink-0"
            style={{
              transform: `translateX(-${startIndex * itemWidth}px)`,
            }}
          >
            <img
              src={item.storyImage}
              alt=""
              className="w-full h-full object-cover"
            />
            <img
              src={item.avatar}
              alt=""
              className="absolute top-2 left-2 w-8 h-8 rounded-full border-2 border-white"
            />
            <p className="absolute bottom-2 left-2 right-2 text-white text-sm truncate">
              {item.username}
            </p>
          </div>
        ))}
      </div>

      {showModal && (
        <StoriesModal
          stories={dataStories}
          currentIndex={currentIndex}
          next={handleNext}
          prev={handlePrev}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

export default Stories;
