import React from "react";
import { useForm } from "../../store/UseForm";
import AdminItem from "../molecules/AdminItem";
import { NavLink, useNavigate } from "react-router-dom";
import { useEffect } from "react";

const AdminList = ({ onEditUser }) => {
  const { fetchUser, user, error, deleteUser } = useForm();

  useEffect(() => { fetchUser(); }, []);

  return (
    <div className="mb-4">
      <NavLink to={"/formADM"} className="btn btn-primary mb-4">
        Add User
      </NavLink>
      {user.length === 0 ? (
        <div className="alert alert-info">Tidak ada user</div>
      ) : (
        <ul className="list-group">
          {user.map((list) => (
            <li className="list-group-item p-3" key={list.id}>
              <AdminItem
                user={list}
                OnEdit={() => onEditUser(list)}
                OnDelete={deleteUser}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};


export default AdminList;
