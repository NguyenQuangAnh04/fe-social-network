import { Loader2, User } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { finishProfile } from "../api/userService";

const CompleteProfile = () => {
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!fullName.trim() || loading) {
      return;
    }
    setLoading(true);
    try {
      await finishProfile(fullName);
      toast.success("Hoàn thành!");
      await new Promise((resolve) => setTimeout(resolve, 2000));

      navigate("/");
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="fixed inset-0 flex justify-center items-center">
      <div className="rouded shadow-lg bg-white w-full max-w-sm p-3">
        <h2 className="text-center font-semibold text-2xl ">Điền họ tên</h2>
        <div className="relative ">
          <User className="absolute left-3 top-1/4" />
          <input
            type="text"
            name=""
            id=""
            disabled={loading}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 bg-gray-50 hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed"
            placeholder="Nhập họ tên"
          />
        </div>
        <button
          onClick={(e) => onSubmit(e)}
          disabled={loading || !fullName.trim()}
          className={`text-center mt-2 p-3 bg-blue-400 rounded-2xl text-white w-full ${
            loading || !fullName.trim()
              ? "bg-gray-400 cursor-not-allowed "
              : "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700  shadow-lg hover:shadow-xl cursor-pointer"
          }  transform transition-transform hover:scale-105 duration-300`}
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin inline-block" />
              Đang xử lý...
            </>
          ) : (
            <>Hoàn thành</>
          )}
        </button>
      </div>
    </div>
  );
};

export default CompleteProfile;
