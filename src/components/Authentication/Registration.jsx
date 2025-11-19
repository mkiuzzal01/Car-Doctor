import { Link, useLocation, useNavigate } from "react-router-dom";
import login_image from "../../assets/images/login/login.svg";
import useAuth from "../../utility/useAuth";

const Registration = () => {
  const { createUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleRegistration = (e) => {
    e.preventDefault();
    const from = e.target;
    const name = from.name.value;
    const email = from.email.value;
    const password = from.password.value;
    const confirmPassword = from.confirm_password.value;
    console.log(name, email, password, confirmPassword);

    if (password === confirmPassword) {
        createUser(email, password)
        .then((result) => {
          console.log(result);
        })
        navigate(location?.state? location.state : '/')
        .catch((error) => {
          console.error(error.message);
        });
    }else{
      alert("Password not match confirm password");
    }
  };
  return (
    <div>
      <div className="hero">
        <div className="hero-content flex-col lg:flex-row">
          <div className="text-center lg:text-left lg:w-1/2">
            <img src={login_image} alt="" />
          </div>
          <div className="card shrink-0 lg:w-1/2 border-2 bg-base-100">
            <form onSubmit={handleRegistration} className="card-body">

  return null;
};

export default Registration;
