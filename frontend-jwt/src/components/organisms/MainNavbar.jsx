import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { useAuth } from "../../store/UseAuth";

const MainNavbar = () => {
const { currentUser, logoutUser } = useAuth();
  return (
    <Navbar expand="lg" bg="primary" variant="dark">
      {" "}
      <Container>
        {" "}
        <Navbar.Brand href="#home" className="me-3 fw-bold text-white">
          Jwt Multi Role App
        </Navbar.Brand>{" "}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />{" "}
        <Navbar.Collapse id="basic-navbar-nav">
          {" "}
          <Nav className="me-auto">{/* menu lain */}</Nav>{" "}
          <Navbar.Text className="fw-bold text-white me-3">
            {" "}
            Welcome, {currentUser?.name}{" "}
          </Navbar.Text>{" "}
          <Nav className="flex-column align-items-start">
            {" "}
            <Nav.Link
              className="btn btn-danger fw-bold text-white"
              onClick={logoutUser}
              href="/login"
            >
              {" "}
              Logout{" "}
            </Nav.Link>{" "}
          </Nav>{" "}
        </Navbar.Collapse>
      </Container>{" "}
    </Navbar>
  );
};

export default MainNavbar;
