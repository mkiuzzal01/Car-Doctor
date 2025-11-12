import { Link, useLocation, useNavigate } from "react-router-dom";
import login_image from "../../assets/images/login/login.svg";
import useAuth from "../../utility/useAuth";
// import axios from "axios";

const Login = () => {
  const { loginUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  
  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const password = form.password.value;
    const email = form.email.value;

    loginUser(email,password)
    .then(()=>
    {
      // const user = {email};
      // axios.post('http://localhost:5000/jwt',user,{withCredentials:true})
      // .then(res=>{
      //   console.log(res.data);
      //   if(res.data.success){
      //   }
      // })
      navigate(location?.state? location.state : '/')
    }
    )
    .catch(error=>{
      console.error(error.message);
    })
    
  };
  return (
    <div>
      <div className="hero">
        <div className="hero-content flex-col lg:flex-row">
          <div className="text-center lg:text-left lg:w-1/2 lg:me-12">
            <img src={login_image} alt="" />
          </div>
          <div className="card shrink-0 lg:w-1/2 border-2 bg-base-100">
            <form onSubmit={handleLogin} className="card-body">
              <h1 className="text-3xl font-bold text-center">Sign In</h1>
              <div className="form-control">

  return null;
};

export default Login;
