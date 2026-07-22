import {React, useState} from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faLock,
  faEye,
  faEyeSlash,
  faPhone,
  faEnvelope
} from "@fortawesome/free-solid-svg-icons";
import { faGoogle, faFacebook } from "@fortawesome/free-brands-svg-icons";
import { motion } from "framer-motion";
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

function Register({ showPassword, loading, islogin, setIsLogin, setLoading, setShowPassword, setOTPSent, setToast, setcredentials, setmethod }) {

  const [fname, setfName] = useState("");
  const [lname, setlName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

    const handleLogin = () => {
    setLoading(true);

    if(!fname || !lname || !email || !phone || !password || !confirmPassword){
      setToast({
        message: "All Fields Required",
        show: true,
        success: false
      });
      setLoading(false);
      return;
    }

    setTimeout(() => {

      fetch(`${BACKEND_URL}/user/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          fname: fname,
          lname: lname,
          email: email,
          phone: phone,
          password: password,
          confirmPassword: confirmPassword
        })
      })
      .then(res => res.json())
      .then(data => {
        setLoading(false);
        console.log(data)
        if(data.success) {
          setOTPSent(true);
          setcredentials(phone);
          setmethod("register");
          setToast({
            show: true,
            message: "Please verify OTP sent to your phone.",
            success: true,
          });
        }else{
          setToast({
            show: true,
            message: data.message,
            success: false,
          });
        }
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
        setToast({
          show: true,
          message: "Registration failed. Please try again.",
          type: "error",
        });
      });

    }, 2000);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full md:w-1/2 flex justify-center items-center md:justify-end md:bg-transparent md:px-6 md:py-10 bg-white"
      >
        <div
          className="
            w-full
            p-8
            md:max-w-md
            md:rounded-3xl
            bg-white
            md:shadow-2xl
            md:border md:border-gray-200 h-content 
            md:max-h-[90vh]
            overflow-y-auto
            scrollbar-none
          "
        >
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800">Welcome Back</h1>

            <p className="text-gray-500 mt-2">Register</p>
          </div>

          {/* Name */}
          <motion.div
          initial={{opacity:0, y:10}}
          animate={{opacity:1, y:0}}
          transition={{duration:0.5, delay:0.2}}
          className="flex flex-row gap-2">
            <div className="relative mb-5">
              <input
                type="text"
                placeholder="First Name"
                value={fname}
                onChange={(e) => setfName(e.target.value)}
                className="
                  peer
                  w-full
                  h-14
                  px-5
                  rounded-xl
                  border-2
                  border-gray-200
                  outline-none
                  transition-all
                  duration-300
                  focus:border-red-500
                  focus:shadow-lg
                  focus:shadow-red-100
                "
              />
              <label
                  className="
                  absolute
                  left-5
                  top-1/2
                  -translate-y-1/2
                  text-gray-500
                  transition-all
                  duration-300
                  pointer-events-none

                  peer-focus:top-0
                  peer-focus:text-xs
                  peer-focus:text-red-500

                  peer-not-placeholder-shown:top-0
                  peer-not-placeholder-shown:text-xs

                  bg-white
                  px-1
                  "
              >
                  First Name
              </label>
            </div>
            <div className="relative mb-5">
              <input
                type="text"
                placeholder="Last Name"
                value={lname}
                onChange={(e) => setlName(e.target.value)}
                className="
                  peer
                  w-full
                  h-14
                  px-5
                  rounded-xl
                  border-2
                  border-gray-200
                  outline-none
                  transition-all
                  duration-300
                  focus:border-red-500
                  focus:shadow-lg
                  focus:shadow-red-100
                "
              />
              <label
                  className="
                  absolute
                  left-5
                  top-1/2
                  -translate-y-1/2
                  text-gray-500
                  transition-all
                  duration-300
                  pointer-events-none

                  peer-focus:top-0
                  peer-focus:text-xs
                  peer-focus:text-red-500

                  peer-not-placeholder-shown:top-0
                  peer-not-placeholder-shown:text-xs

                  bg-white
                  px-1
                  "
              >
                  Last Name
              </label>
            </div>
          </motion.div>

          {/* Email */}
          <motion.div
          initial={{opacity:0, y:10}}
          animate={{opacity:1, y:0}}
          transition={{duration:0.5, delay:0.2}}
          className="relative mb-5">
            <FontAwesomeIcon
              icon={faEnvelope}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type="text"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="
                peer
                w-full
                h-14
                pl-12
                rounded-xl
                border-2
                border-gray-200
                outline-none
                transition-all
                duration-300
                focus:border-red-500
                focus:shadow-lg
                focus:shadow-red-100
              "
            />
            <label
                className="
                absolute
                left-12
                top-1/2
                -translate-y-1/2
                text-gray-500
                transition-all
                duration-300
                pointer-events-none

                peer-focus:top-0
                peer-focus:text-xs
                peer-focus:text-red-500

                peer-not-placeholder-shown:top-0
                peer-not-placeholder-shown:text-xs

                bg-white
                px-1
                "
            >
                Email
            </label>
          </motion.div>

              {/* Phone Number */}
          <motion.div
          initial={{opacity:0, y:10}}
          animate={{opacity:1, y:0}}
          transition={{duration:0.5, delay:0.2}}
          className="relative mb-3">
            <FontAwesomeIcon
              icon={faPhone}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type="text"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="
                peer
                w-full
                h-14
                pl-12
                rounded-xl
                border-2
                border-gray-200
                outline-none
                transition-all
                duration-300
                focus:border-red-500
                focus:shadow-lg
                focus:shadow-red-100
              "
            />
            <label
                className="
                absolute
                left-12
                top-1/2
                -translate-y-1/2
                text-gray-500
                transition-all
                duration-300
                pointer-events-none

                peer-focus:top-0
                peer-focus:text-xs
                peer-focus:text-red-500

                peer-not-placeholder-shown:top-0
                peer-not-placeholder-shown:text-xs

                bg-white
                px-1
                "
            >
                Phone Number
            </label>
          </motion.div>

          {/* Password */}
          <motion.div
          initial={{opacity:0, y:10}}
          animate={{opacity:1, y:0}}
          transition={{duration:0.5, delay:0.2}}
          className="relative mb-3">
            <FontAwesomeIcon
              icon={faLock}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="
                peer
                w-full
                h-14
                pl-12
                rounded-xl
                border-2
                border-gray-200
                outline-none
                transition-all
                duration-300
                focus:border-red-500
                focus:shadow-lg
                focus:shadow-red-100
              "
            />
            <label
                className="
                absolute
                left-12
                top-1/2
                -translate-y-1/2
                text-gray-500
                transition-all
                duration-300
                pointer-events-none

                peer-focus:top-0
                peer-focus:text-xs
                peer-focus:text-red-500

                peer-not-placeholder-shown:top-0
                peer-not-placeholder-shown:text-xs

                bg-white
                px-1
                "
            >
                Password
            </label>

            <FontAwesomeIcon
              icon={showPassword ? faEyeSlash : faEye}
              onClick={() => setShowPassword(!showPassword)}
              className="
                absolute
                right-4
                top-1/2
                -translate-y-1/2
                text-gray-500
                cursor-pointer
                hover:text-red-500
                transition-all
              "
            />
          </motion.div>

          <motion.div
          initial={{opacity:0, y:10}}
          animate={{opacity:1, y:0}}
          transition={{duration:0.5, delay:0.2}}
          className="relative mb-3">
            <FontAwesomeIcon
              icon={faLock}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="
                peer
                w-full
                h-14
                pl-12
                rounded-xl
                border-2
                border-gray-200
                outline-none
                transition-all
                duration-300
                focus:border-red-500
                focus:shadow-lg
                focus:shadow-red-100
              "
            />
            <label
                className="
                absolute
                left-12
                top-1/2
                -translate-y-1/2
                text-gray-500
                transition-all
                duration-300
                pointer-events-none

                peer-focus:top-0
                peer-focus:text-xs
                peer-focus:text-red-500

                peer-not-placeholder-shown:top-0
                peer-not-placeholder-shown:text-xs

                bg-white
                px-1
                "
            >
                Confirm Password
            </label>

            <FontAwesomeIcon
              icon={showPassword ? faEyeSlash : faEye}
              onClick={() => setShowPassword(!showPassword)}
              className="
                absolute
                right-4
                top-1/2
                -translate-y-1/2
                text-gray-500
                cursor-pointer
                hover:text-red-500
                transition-all
              "
            />
          </motion.div>

          {/* Login Button */}
          <motion.button
          initial={{opacity:0, y:10}}
          animate={{opacity:1, y:0}}
          transition={{duration:0.5, delay:0.2}}
            onClick={handleLogin}
            disabled={loading}
            className="
              w-full
              h-14
              rounded-full
              bg-gradient-to-r
              from-red-600
              to-red-800
              text-white
              font-semibold
              hover:scale-105
              hover:shadow-xl
              active:scale-95
              disabled:opacity-70
              cursor-pointer
            "
          >
            {loading ? (
              <div className="flex justify-center">
                <div
                  className="
                    h-6
                    w-6
                    border-2
                    border-white
                    border-t-transparent
                    rounded-full
                    animate-spin
                  "
                />
              </div>
            ) : (
              "Create Account"
            )}
          </motion.button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-7">
            <div className="flex-1 h-[1px] bg-gray-300"></div>

            <span className="text-gray-500 text-sm">OR</span>

            <div className="flex-1 h-[1px] bg-gray-300"></div>
          </div>

          {/* Social Buttons */}
          <motion.div
          initial={{opacity:0, y:10}}
          animate={{opacity:1, y:0}}
          transition={{duration:0.5, delay:0.2}}
          className="flex justify-center items-center w-full gap-4">
            <button
              className="
                w-full
                h-15
                rounded-xl
                shadow-lg
                flex
                gap-2
                bg-gray-100
                items-center
                justify-center
                transition-all
                duration-300
                hover:-translate-y-2
                hover:shadow-xl
                active:scale-90
                text-xl
                font-medium
                cursor-pointer
              "
            >
              <FontAwesomeIcon
                icon={faGoogle}
                className="text-3xl text-red-600"
              /> Google
            </button>

            <button
              className="
                w-full
                h-15
                rounded-xl
                shadow-lg
                flex
                gap-2
                bg-gray-100
                items-center
                justify-center
                transition-all
                duration-300
                hover:-translate-y-2
                hover:shadow-xl
                active:scale-90
                text-xl
                font-medium
                cursor-pointer
              "
            >
              <FontAwesomeIcon
                icon={faFacebook}
                className="text-3xl text-blue-600"
              /> Facebook
            </button>
          </motion.div>

          {/* Footer */}
          <p className="text-center mt-8 text-gray-600">
            Already have an account?
            <span
              onClick={() => setIsLogin(!islogin)}
              className="text-red-600 font-semibold ml-2 hover:underline cursor-pointer"
            >
              Login
            </span>
          </p>
        </div>
      </motion.div>
    </>
  );
}

export default Register;
