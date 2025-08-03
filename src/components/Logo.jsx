const Logo = ({ hiddenSearch}) => {
  return (
    <div>
      {hiddenSearch && (
        <div className="text-black text-sm sm:text-xl md:text-2xl font-semibold py-2">
          <a href="/">NQA Social</a>
        </div>
      )}
    </div>
  );
};

export default Logo;
