const Avatar = ({ fullname }) => {
  const firstLetter = fullname ? fullname.charAt(0).toUpperCase() : "?";
  const lastWord = fullname ? fullname.trim().split(" ").pop() : "";

  const lastName = fullname ? lastWord.charAt(0).toUpperCase() : "";

  return (
    <div className="w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center font-bold">
      <p className="text-white text-4xl font-bold">{firstLetter}</p>
      <p className="text-white text-4xl font-bold">{lastName}</p>
    </div>
  );
};

export default Avatar;
