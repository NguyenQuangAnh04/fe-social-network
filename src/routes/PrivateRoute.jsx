import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import api from "../api/axiosClient";

export default function PrivateRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    api
      .get("/check-auth")
      .then(() => setAuthorized(true))
      .catch((err) => {
        setAuthorized(false);
        console.error("Lỗi :" + err.message);
      })
      .finally(() => setLoading(false));
  }, []);
  if (loading) return <div>Loading...</div>;

  return authorized ? children : <Navigate to={"/login"} replace />;
}
