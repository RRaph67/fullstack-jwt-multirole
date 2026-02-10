import RegisPage from "./components/templates/RegisPage";
import LoginPage from "./components/templates/LoginPage";
import UserPage from "./components/templates/UserPage";
import AdminPage from "./components/templates/AdminPage";
import AdminNavbar from "./components/organisms/AdminNavbar";
import MainNavbar from "./components/organisms/MainNavbar"
import AdminForm from "./components/molecules/AdminForm";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Outlet } from "react-router-dom";

const UserNav = () => (
  <div className="">
    <MainNavbar />
    <div className="flex-grow-1">
      <Outlet/>
    </div>
  </div>
)

const AdminNav = () => (
  <div className="">
    <AdminNavbar />
    <div className="flex-grow-1">
      <Outlet/>
    </div>
  </div>
)

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RegisPage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route element={<UserNav />}>
          <Route path="/home" element={<UserPage />} />
        </Route>

        <Route element={<AdminNav />}>
          <Route path="/homeADM" element={<AdminPage />} />
          <Route path="/formADM" element={<AdminForm />} />
          <Route path="/formADM/:id" element={<AdminPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
