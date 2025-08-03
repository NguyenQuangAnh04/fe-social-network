const PostImage = ({ images }) => {
  // const count = images?.length || 0;
  // const [indexImage, setIndexImage] = useState(0);

  // const next = () => {
  //   setIndexImage((prev) => (prev < count - 1 ? prev + 1 : 0));
  // };
  // const prev = () => {
  //   setIndexImage((prev) => (prev > 0 ? prev - 1 : count - 1));
  // };
  return (
    <div>
      <div className=" overflow-hidden w-full h-full rounded-xl">
        <div className="flex transition-transform duration-500 ease-in-out aspect-video">
          <img
            src={images}
            alt=""
            className="w-full h-full object-contain flex-shrink-0 "
          />
        </div>
      </div>
    </div>
  );
};

export default PostImage;
