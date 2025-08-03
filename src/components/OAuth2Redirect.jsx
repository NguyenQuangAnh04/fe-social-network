// import { useEffect } from "react";
// import { useNavigate, useSearchParams } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// const OAuth2Redirect = () => {
//   const [searchParams] = useSearchParams();
//   const navigate = useNavigate();
//   const { currentUser } = useAuth();

//   useEffect(() => {
//     const error = searchParams.get("error");
//     if (error) {
//       console.error(error);
//       navigate("/login", { replace: true });
//       return;
//     }

//     if(token){
//         try{
//             localStorage.set
//         }
//     }
//   });
//   return <div></div>;
// };

// export default OAuth2Redirect;
