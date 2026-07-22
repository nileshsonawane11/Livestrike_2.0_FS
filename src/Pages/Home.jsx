import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faLock,
  faEye,
  faEyeSlash,
} from "@fortawesome/free-solid-svg-icons";
import { faGoogle, faFacebook } from "@fortawesome/free-brands-svg-icons";
import { motion } from "framer-motion";
import Login from "../Components/Auth/Login.jsx";
import OTP from "../Components/Auth/OTP.jsx";
import Register from "../Components/Auth/Register.jsx";
import Toast from "../Components/Toast.jsx";
import { useState } from "react";

function Home() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [islogin, setIsLogin] = useState(true);
  const [OTPsent, setOTPSent] = useState(false);
  const [toast, setToast] = useState({
    show: false,
    message: "",
    success:true,
  });
  const [credentials, setcredentials] = useState("");
  const [method, setmethod] = useState("");
  return (
    <motion.div
      className="max-h-screen overflow-hidden min-h-screen flex bg-[url('https://getwallpapers.com/wallpaper/full/6/2/f/601790.jpg')] bg-cover bg-center"
    >
      {/* Left Section */}
      {!OTPsent ? (islogin ?
        <Login setmethod={setmethod} setcredentials={setcredentials} setOTPSent={setOTPSent} OTPsent={OTPsent} showPassword={showPassword} loading={loading} islogin={islogin} setIsLogin={setIsLogin} setLoading={setLoading} setShowPassword={setShowPassword} setToast={setToast}/> :
        <Register setmethod={setmethod} setcredentials={setcredentials} setOTPSent={setOTPSent} OTPsent={OTPsent} showPassword={showPassword} loading={loading} islogin={islogin} setIsLogin={setIsLogin} setLoading={setLoading} setShowPassword={setShowPassword} setToast={setToast}/>):
        <OTP method={method} credentials={credentials} setOTPSent={setOTPSent} OTPsent={OTPsent} showPassword={showPassword} loading={loading} islogin={islogin} setIsLogin={setIsLogin} setLoading={setLoading} setShowPassword={setShowPassword} setToast={setToast}/>}
      {}

      <Toast Toast={toast} setToast={setToast}/>

      {/* Right Section */}
      <div
        className="
          hidden
          md:flex
          w-1/2
          items-center
          justify-center
          
        "
      >
        <div className="text-center text-white p-10">
          <h1 className="text-5xl font-bold mb-5">
            Score Every Moment ⚡
          </h1>

          <p className="text-xl opacity-90 max-w-lg">
            From cricket and football to basketball and more,
            keep every match, player, and tournament under
            control with powerful real-time scoring tools.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default Home;
