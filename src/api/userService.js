import axios from "axios";
import api from "./axiosClient";

const login = (username, password) => {
  return axios.post(
    "http://localhost:8080/api/login",
    { username, password },
    { withCredentials: true } // ⚡ BẮT BUỘC
  );
};

const register = (username, password, email, fullName, confirmPassword) => {
  return axios.post(
    "http://localhost:8080/api/register",
    {
      username,
      password,
      email,
      fullName,
      confirmPassword,
    },
    { withCredentials: true }
  );
};

const verifyOTP = (email, otp) => {
  return axios.post("http://localhost:8080/api/verifyOTP", null, {
    params: { email: email, otp: otp },
  });
};
const logout = () => {
  return axios.post(
    "http://localhost:8080/api/logout",
    {},
    { withCredentials: true }
  );
};
const getInforUser = () => {
  return api.get("/getInfoUser");
};

const finishProfile = (fullName) => {
  return api.post("/complete-profile", { fullName: fullName });
};

const findByName = async (name) => {
  return await axios.get("http://localhost:8080/api/searchByName", {
    params: { name: name },
  });
};

const findAll = () => {
  return api.get("");
}
export {
  findByName,
  finishProfile,
  getInforUser,
  login,
  logout,
  register,
  verifyOTP,
  findAll,
};
