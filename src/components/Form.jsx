import { useState } from "react";
import { toast } from "react-toastify";
import useAuth from "../hooks/useAuth";

const Form = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { onLogin } = useAuth();
  const loginBtn = () => {
    onLogin.mutate(
      { username, password },
      {
        onSuccess: () => {
          toast.success("Đăng nhập thành công!");
        },
        onError: (err) => {
          const message =
            err.response?.data?.message || err.message || "Đăng nhập thất bại";
          toast.error(message);
        },
      }
    );
  };

  const handleGoogleLogin = async () => {
    window.location.href =
      await "http://localhost:8080/oauth2/authorization/google";
  };

  const handleGithubLogin = async () => {
    window.location.href =
      await "http://localhost:8080/oauth2/authorization/github";
  };

  return (
    <div className=" px-10 py-20  border-2 border-gray-100 rounded-3xl ">
      <div className="bg-white">
        <h1 className="text-5xl font-semibold">Welcome Back</h1>
        <p className="font-me text-lg text-gray-500 mt-4 ">
          Welcome Back! Please enter your details.
        </p>
        <div className="mt-8">
          <div>
            <label className="text-lg font-medium" htmlFor="">
              Username
            </label>
            <input
              className=" w-full border-2 border-gray-100 rounded-xl p-4 mt-1 bg-transparent"
              type="text"
              placeholder="Enter your username!"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div>
            <label className="text-lg font-medium" htmlFor="">
              Password
            </label>
            <input
              className=" w-full border-2 border-gray-100 rounded-xl p-4 mt-1 bg-transparent"
              type="password"
              placeholder="Enter your password!"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="mt-8 flex justify-between items-center">
            <div>
              <input type="checkbox" name="" id="remember" />
              <label
                htmlFor="remember"
                className="ml-2 text-base font-semibold"
              >
                Remember for 30 days
              </label>
            </div>
            <button className="font-medium text-base text-violet-400">
              Forgot password
            </button>
          </div>
          <div className=" mt-1 flex flex-col gap-y-4">
            <button
              className="bg-violet-500 cursor-pointer  text-white text-lg font-bold py-3 rounded-xl active:scale-[.98] active:duration-75 hover:scale-[1.01] ease-in-out transition-all"
              onClick={() => loginBtn()}
            >
              Sign in
            </button>
            <button
              className="flex border-2 border-gray-100 py-3 rounded-xl items-center justify-center gap-2 active:scale-[.98] cursor-pointer active:duration-75 hover:scale-[1.01] ease-in-out transition-all"
              onClick={() => handleGoogleLogin()}
            >
              <svg
                widths={24}
                height={24}
                xmlns="http://www.w3.org/2000/svg"
                x="0px"
                y="0px"
                viewBox="0 0 48 48"
              >
                <path
                  fill="#fbc02d"
                  d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12	s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20	s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
                ></path>
                <path
                  fill="#e53935"
                  d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039	l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
                ></path>
                <path
                  fill="#4caf50"
                  d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36	c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
                ></path>
                <path
                  fill="#1565c0"
                  d="M43.611,20.083L43.595,20L42,20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571	c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
                ></path>
              </svg>
              Sign in with Google
            </button>
            <button className="bg-white shadow rounded mt-4 w-full hover:scale-[1.01] transform transition-transform duration-200 cursor-pointer">
              <div
                className="flex gap-2 items-center justify-center py-2"
                onClick={() => handleGithubLogin()}
              >
                <img
                  src="https://cdn-icons-png.flaticon.com/512/25/25231.png"
                  alt=""
                  className="w-7 h-7 rounded-full"
                />
                <p>Sign in with Github</p>
              </div>
            </button>
          </div>

          <div className="mt-1 flex  justify-center  items-center">
            <p className="font-medium text-base">
              <a href="/register">Don't have an account?</a>
            </p>
            <button className="text-violet-500 text-base font-medium ml-2">
              Sign up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Form;
