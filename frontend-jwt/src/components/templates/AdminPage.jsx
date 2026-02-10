import React, { useState } from "react";
import AdminList from "../organisms/AdminList";
import AdminForm from "../molecules/AdminForm";

const AdminPage = () => {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div className="container my-4">
      <h2 className="mb-4 fw-bold">User List - Admin</h2>
      {selectedUser ? (
        <AdminForm
          onEdit={selectedUser}
          onFinish={() => setSelectedUser(null)}
        />
      ) : (
        <AdminList onEditUser={setSelectedUser} />
      )}
    </div>
  );
};

export default AdminPage;
