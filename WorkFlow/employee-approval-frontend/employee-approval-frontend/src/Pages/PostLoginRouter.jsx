// import { useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { getApplicationByUser } from "../services/api";

// export default function PostLoginRouter() {
//   const navigate = useNavigate();
//   const user = JSON.parse(localStorage.getItem("user"));

//   useEffect(() => {
//     if (!user) return navigate("/login");

//     getApplicationByUser(user.userId)
//       .then((res) => {
//         if (res.data) navigate("/application-dashboard", { state: { application: res.data } });
//         else navigate("/new-registration");
//       })
//       .catch(() => navigate("/new-registration"));
//   }, []);

//   return null;
// }


import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useSelector } from 'react-redux';

export default function PostLoginRouter() {
  const navigate = useNavigate();
  const user = useSelector(state => state.user.user) || JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    // ADMIN → Admin Page
    if (user.roleName === "ADMIN") {
      navigate("/admin");
      return;
    }

    // EMPLOYEE FLOW
    if (user.roleName === "EMP") {
      axios
        .get(`http://localhost:9090/api/applications/user/${user.userId}`)
        .then(res => {
          if (res.data && res.data.length > 0) {
            navigate("/application-dashboard");
          } else {
            navigate("/new-registration");
          }
        })
        .catch(() => navigate("/new-registration"));
      return;
    }

    // ALL OTHER ROLES → APPROVER DASHBOARD
    navigate("/role-dashboard");

  }, [user]);

  return null;
}

