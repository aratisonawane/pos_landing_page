import { Link } from "react-router-dom";
import { sideImg } from "../../assets";
import RegisterForm from "./RegisterForm";
import { useState } from "react";
import Login from "./Login";
 
const Register = () => {
  const [page, setPage] = useState("register");
  return (
    <div className="min-h-screen w-full bg-white overflow-auto">
      <div className="flex min-h-screen">
        <div className="flex flex-1 items-center justify-center px-6 sm:px-10 md:px-16 lg:px-24">
          <div className="w-full max-w-md">
            <Link to={"/"} className="block w-fit mb-4">
              <img
                src="/logo.png"
                alt="logo"
                className="h-20 w-auto object-contain"
              />
            </Link>
 
            {page === "register" ? (
              <RegisterForm onChange={() => setPage("login")} />
            ) : (
              <Login onChange={() => setPage("register")} />
            )}
          </div>
        </div>
        <div className="hidden lg:block flex-1 relative">
          <img
            src={sideImg}
            alt="Signup visual"
            className="absolute inset-0 h-full w-full object-cover rounded-l-3xl"
          />
        </div>
      </div>
    </div>
  );
};
 
export default Register;