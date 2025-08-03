import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { verifyOTP } from "../api/userService";

const OtpInput = () => {
  const location = useLocation();
  const email = location.state?.email;
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const navigate = useNavigate();
  const inputsRef = useRef([]);
  const handleChange = async (e, index) => {
    const value = e.target.value;
    if (!/^[0-9]?$/.test(value)) return;
    const newOtp = [...otp];
    console.log(newOtp);
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      inputsRef.current[index + 1].focus();
    }
  };
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };
  useEffect(() => {
    if (!email) {
      toast.error("Không tìm thấy email. Vui lòng đăng ký lại.");
      navigate("/register");
    }
  }, [email, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpCode = otp.join("");
    if (otpCode.length !== 6) {
      toast.error("Vui lòng nhập đủ 6 số");
      return;
    }
    try {
      await verifyOTP(email, otpCode);
      toast.success("Xác minh OTP thành công!");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "OTP không hợp lệ");
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text");
    const number = pastedData.replace(/\D/g, "").slice(0, 6);
    if (number.length === 0) {
      toast.error("Vui lòng paste mã OTP hợp lệ (chỉ chứa số)");
      return;
    }

    const newOtp = new Array(6).fill("");
    for (let i = 0; i < number.length; i++) {
      newOtp[i] = number[i];
    }
    setOtp(newOtp);
  };
  return (
    <div className="fixed inset-0  flex justify-center items-center ">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-lg p-8 max-w-sm w-full space-y-4"
      >
        <h2 className="text-center font-semibold ">Nhập mã OTP</h2>
        <p className="text-center text-gray-600 text-sm">
          Vui lòng nhập mã OTP đã gửi đến <br />
          <span className="font-semibold">{email}</span>
        </p>
        <div className="flex items-center gap-2" onPaste={handlePaste}>
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputsRef.current[index] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="w-12 h-12 border border-gray-300 rounded text-center text-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              name=""
              id=""
            />
          ))}
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-3 rounded-xl hover:scale-105 transform transition-transform"
        >
          Xác minh
        </button>
      </form>
    </div>
  );
};

export default OtpInput;
