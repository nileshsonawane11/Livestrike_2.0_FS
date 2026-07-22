import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

function OTPVerification({
  credentials,
  loading,
  setLoading,
  setOTPSent,
  setToast,
  method
}) {
  const [otp, setOtp] = useState([
    "",
    "",
    "",
    "",
  ]);
  const Navigate = useNavigate();
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;

    setOtp(newOtp);

    if (value && index < 3) {
      document
        .getElementById(`otp-${index + 1}`)
        ?.focus();
    }
  };

  const handleKeyDown = (
    e,
    index
  ) => {
    if (
      e.key === "Backspace" &&
      !otp[index] &&
      index > 0
    ) {
      document
        .getElementById(`otp-${index - 1}`)
        ?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();

    const pasted =
      e.clipboardData
        .getData("text")
        .trim();

    if (!/^\d+$/.test(pasted))
      return;

    const digits = pasted
      .slice(0, 4)
      .split("");

    const newOtp = [
      "",
      "",
      "",
      "",
    ];

    digits.forEach((digit, i) => {
      newOtp[i] = digit;
    });

    setOtp(newOtp);
  };

  const handleVerify = async () => {
    const otpValue =
      otp.join("");

    if (otpValue.length !== 4) {
      setToast({
        success: false,
        message: "Please enter a valid OTP",
        show: true
      });
      return;
    }

    try {
      setLoading(true);

      await new Promise(
        (resolve) =>
          setTimeout(resolve, 2000)
      );

      fetch(`${BACKEND_URL}/user/verify_OTP/${method}`,{
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          otpValue,
          credentials: credentials
        })
      })
      .then((res)=>res.json())
      .then((data)=>{
        console.log(data)
        if(data.success){
          localStorage.setItem('token', data.token);
          Navigate('/home', {replace: true});
        }else{
          setToast({
            success: false,
            message: data.message,
            show: true
          })
        }
      })
      .catch((err)=>{
        console.log(err)
      })

    } catch (error) {
      setToast({
        success: false,
        message: "OTP Verification Failed",
        show: true
      });
    } finally {
      setLoading(false);
    }
  };

  const resendOTP = () => {
    setTimer(30);

    setToast({
      success: true,
      message: "OTP Resent",
      show: true
    });
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -50,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.5,
      }}
      className="
        w-full
        md:w-1/2
        flex
        items-center
        justify-center
        bg-white
        md:bg-transparent
        md:px-6
        md:py-10
      "
    >
      <div
        className="
          w-full
          max-w-md
          p-8
          rounded-3xl
          bg-white
          md:bg-white/90
          backdrop-blur-lg
          border-gray-200
          min-h-[600px]
          flex
          flex-col
          justify-center
          items-center
          gap-10
        "
      >
        <motion.div
          initial={{
            opacity: 0,
            y: -20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold text-gray-800">
            Verify OTP
          </h1>

          <p className="text-gray-500 mt-2">
            Enter the 4-digit code
            sent to your email or
            phone.
          </p>
        </motion.div>

        <motion.div
          initial={{
            scale: 0.8,
          }}
          animate={{
            scale: 1,
          }}
          className="flex gap-4"
          onPaste={handlePaste}
        >
          {otp.map(
            (digit, index) => (
              <motion.input
                key={index}
                id={`otp-${index}`}
                type="text"
                value={digit}
                maxLength={1}
                onChange={(e) =>
                  handleChange(
                    e.target.value,
                    index
                  )
                }
                onKeyDown={(e) =>
                  handleKeyDown(
                    e,
                    index
                  )
                }
                whileFocus={{
                  scale: 1.1,
                }}
                className="
                  w-16
                  h-16
                  rounded-xl
                  border-2
                  border-gray-300
                  text-center
                  text-2xl
                  font-bold
                  outline-none
                  transition-all
                  focus:border-red-500
                  focus:shadow-lg
                  focus:shadow-red-200
                "
              />
            )
          )}
        </motion.div>

        <div className="text-center">
          {timer > 0 ? (
            <span className="text-gray-500">
              Resend OTP in {timer}s
            </span>
          ) : (
            <button
              onClick={resendOTP}
              className="
                text-red-600
                font-semibold
                hover:underline
              "
            >
              Resend OTP
            </button>
          )}
        </div>

        <motion.button
          whileHover={{
            scale: 1.03,
          }}
          whileTap={{
            scale: 0.95,
          }}
          onClick={handleVerify}
          disabled={loading}
          className="
            w-full
            h-14
            rounded-full
            bg-gradient-to-r
            from-red-600
            via-red-700
            to-red-800
            text-white
            font-semibold
            shadow-lg
            disabled:opacity-70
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
            "Verify OTP"
          )}
        </motion.button>

        <button
          onClick={() =>
            setOTPSent(false)
          }
          className="
            text-gray-500
            hover:text-red-600
            transition-colors
          "
        >
          ← Back to Login
        </button>
      </div>
    </motion.div>
  );
}

export default OTPVerification;