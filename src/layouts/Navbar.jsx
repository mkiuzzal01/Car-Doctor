import { Link, Navigate, useNavigate } from "react-router-dom";
import logo from "../assets/logo.svg";
import axios from "axios";
import useAuth from "../utility/useAuth";

const Navbar = () => {
  const { logOut, user } = useAuth();
  const navigate = useNavigate();
  const handleLogOut = () => {
    logOut()
      .then(() => {
        axios
          .post("http://localhost:5000/Logout", user, { withCredentials: true })
          .then((res) => {
            if (res.data.success) {
              navigate("/");
            }
          });
      })
      .then((error) => {
        console.error(error.message);
      });
  };

  const navLink = (
    <>
      <Link to="/">Home</Link>
      {user && <Link to="/Booking">Booking</Link>}
    </>
  );
  return (
    <div className="navbar bg-base-100 my-8">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"

      </div>
    </div>
  );
};

export default Navbar;
