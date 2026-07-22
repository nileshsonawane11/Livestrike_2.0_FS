import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useNavigate } from "react-router-dom";
import {
  faUser,
  faLock,
  faEye,
  faEyeSlash,
} from "@fortawesome/free-solid-svg-icons";
import { faGoogle, faFacebook } from "@fortawesome/free-brands-svg-icons";
import { motion } from "framer-motion";
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

function App({
  showPassword,
  loading,
  islogin,
  setIsLogin,
  setLoading,
  setShowPassword,
  setOTPSent,
  setToast,
  setcredentials,
  setmethod
}) {
  const App_ID = import.meta.env.VITE_FACEBOOK_APP_ID;

  const [phone, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [remember, setremember] = useState(false);

  const Navigate = useNavigate();

  useEffect(() => {
    window.fbAsyncInit = function () {
      FB.init({
        appId: App_ID,
        cookie: true,
        xfbml: true,
        version: "v23.0",
      });
    };

    const script = document.createElement("script");
    script.src = "https://connect.facebook.net/en_US/sdk.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const loginWithFacebook = () => {
    FB.login(
      (response) => {
        fetch(`${BACKEND_URL}/auth/facebook`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            accessToken: response.authResponse.accessToken,
          }),
        })
          .then((res) => res.json())
          .then((data) => {
            console.log("Server response:", data);
          })
          .catch((error) => {
            console.error("Error during authentication:", error);
          });
      },
      { scope: "public_profile,email" },
    );
  };

  const handleLogin = () => {

    if(!phone || !password){
      setToast({
        show: true,
        message: "All Fields Required",
        success: false,
      });
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);

      fetch(`${BACKEND_URL}/user/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          phone: phone,
          password: password,
          remember: remember
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            // setcredentials(phone);
            // setOTPSent(true);
            // setmethod("login");
            setToast({
              show: true,
              message: "Login successful",
              success: true,
            });
            Navigate("/home", {replcae: true});
          } else {
            setToast({
              show: true,
              message: data.message,
              success: false,
            });
          }
        })
        .catch((error) => {
          console.error("Error during login:", error);
        });
    }, 2000);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full md:w-1/2 flex items-center bg-white justify-end md:bg-transparent md:px-6 md:py-10 "
      >
        <div
          className="
            w-full
            p-8
            md:max-w-md
            md:rounded-3xl
            bg-white
            md:shadow-2xl
            md:border md:border-gray-200
          "
        >
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800">Welcome Back</h1>

            <p className="text-gray-500 mt-2">Login to continue</p>
          </div>

          {/* Email */}
          <motion.div
          initial={{opacity:0, y:10}}
          animate={{opacity:1, y:0}}
          transition={{duration:0.5, delay:0.2}}
          className="relative mb-5">
            <FontAwesomeIcon
              icon={faUser}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type="text"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setemail(e.target.value)}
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
              onChange={(e) => setpassword(e.target.value)}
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

          {/* Remember Me */}
          <motion.div
          initial={{opacity:0, y:10}}
          animate={{opacity:1, y:0}}
          transition={{duration:0.5, delay:0.2}}
          className="flex justify-between items-center mb-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" onChange={()=>{setremember(prev => !prev)}} className="accent-red-500" />
              <span className="text-sm text-gray-600">Remember Me</span>
            </label>

            <a
              href="#"
              className="text-red-600 hover:underline text-sm font-bold"
            >
              Forgot Password?
            </a>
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
              "Login"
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
              />{" "}
              Google
            </button>

            <button
              onClick={()=>{
                loginWithFacebook()
              }}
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
              />{" "}
              Facebook
            </button>
          </motion.div>

          {/* Footer */}
          <p className="text-center mt-8 text-gray-600">
            Don't have an account?
            <span
              onClick={() => setIsLogin(!islogin)}
              className="text-red-600 font-semibold ml-2 hover:underline cursor-pointer"
            >
              Create Account
            </span>
          </p>
        </div>
      </motion.div>
    </>
  );
}

export default App;
