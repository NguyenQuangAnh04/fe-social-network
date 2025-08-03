import { faHeart } from "@fortawesome/free-regular-svg-icons";
import { faHeart as faHeartSolid } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import api from "../api/axiosClient";
import useLikePost from "../hooks/useLikePost";
import useUnLikePost from "../hooks/useUnlikePost";

const LikeBtn = ({ postId, likes }) => {
  const [userCurrent, setUserCurrent] = useState(null);
  const { mutate: likeMutate, isPending: isLiking } = useLikePost();
  const { mutate: unlikeMutate, isPending: isUnliking } = useUnLikePost();
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const getInforUser = async () => {
      try {
        const response = await api.get("/getInfoUser", {
          withCredentials: true,
        });
        setUserCurrent(response.data);
      } catch (err) {
        console.log(err.message);
      }
    };
    getInforUser();
  }, []);

  const isLiked =
    userCurrent && likes?.some((like) => like.userId === userCurrent.id);

  const handleClick = () => {
    if (!userCurrent || isLiking || isUnliking) return;
    setTimeout(() => setIsAnimating(false), 400);
    if (isLiked) {
      unlikeMutate({ postId });
    } else {
      likeMutate({ postId });
    }
  };

  return (
    <div className="text-2xl">
      <FontAwesomeIcon
        icon={isLiked ? faHeartSolid : faHeart}
        onClick={handleClick}
        className={`${
          isLiked ? "text-red-500" : "text-gray-500"
        } cursor-pointer text-xl ${
          isLiking || isUnliking ? "opacity-50 cursor-not-allowed" : ""
        } transition-transform duration-300 ${isAnimating ? "scale-125" : ""}`}
      />
    </div>
  );
};

export default LikeBtn;
