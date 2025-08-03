const ListMessage = ({ messages, searchTerm }) => {
  const filltered = messages.filter((msg) =>
    msg.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  return (
    <div c>
      {filltered.map((item) => (
        <div key={item.id} className="flex gap-2 space-y-5">
          <img src={item.avatar} className="w-10 h-10 rounded-full" alt="" />
          <div>
            <h4 className="text-[15px]">{item.name}</h4>
            <p className="text-[12px] text-gray-400">{item.preview}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ListMessage;
