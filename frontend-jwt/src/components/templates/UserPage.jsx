import UserList from "../organisms/UserList";

const UserPage = () => {
  return (
    <>
      <div className="container my-4">
        <h2 className="mb-4 fw-bold">User List</h2>
        <UserList></UserList>
      </div>
    </>
  );
};

export default UserPage;
