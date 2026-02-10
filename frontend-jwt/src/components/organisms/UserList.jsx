import React, { useEffect } from "react";
import { useForm } from "../../store/UseForm";
import UserItem from "../molecules/UserItem";
import { useNavigate } from "react-router-dom";

const UserList = () => {
  const { fetchUser, user, error } = useForm();
  const navigate = useNavigate();

  useEffect(() => {
    fetchUser();
  }, []);

  useEffect(() => {
    if (error === "Unauthorized") {
      navigate("/login"); // otomatis pindah ke login
    }
  }, [error, navigate]);

  return (
    <div className="mb-4">
      {user.length === 0 ? (
        <div className="alert alert-info">Tidak ada user</div>
      ) : (
        <ul className="list-group">
          {user.map((list) => (
            <li key={list.id} className="list-group-item p-3">
              <UserItem user={list} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserList;

// import React, { useEffect } from "react";
// import { useForm } from "../../store/UseForm";
// import UserItem from "../molecules/UserItem";
// import { useNavigate } from "react-router-dom";

// const UserList = () => {
//   const { fetchUser, user, error } = useForm();
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchUser();
//   }, []);

//   useEffect(() => {
//     if (error === "Unauthorized") {
//       navigate("/login");
//     }
//   }, [error, navigate]);
//   return (
//     <div className="mb-4">
//       {user.length === 0 ? (
//         <div className="alert alert-info">Tidak ada user</div>
//       ) : (
//         <ul className="list-group">
//           {user.map((list) => (
//             <li key={list.id} className="list-group-item p-3">
//               <UserItem />
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// export default UserList;

