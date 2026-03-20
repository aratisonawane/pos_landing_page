import { useCallback, useEffect, useState } from "react";

const usernameRegex = /^[A-Za-z]+(?: [A-Za-z]+)*$/;
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const passRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/;
const addressRegex = /^[a-zA-Z0-9\s,.'#\/-]+$/;
const phoneRegex = /^\+?[0-9]{10}$/;

const useResendOtpTimer = (initialTime = 60) => {
  const [timeLeft, setTimeLeft] = useState(0);
  const [canResend, setCanResend] = useState(true);

  useEffect(() => {
    if (timeLeft === 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const startTimer = useCallback(() => {
    setTimeLeft(initialTime);
    setCanResend(false);
  }, [initialTime]);

  return {
    timeLeft,
    canResend,
    startTimer,
  };
};

export {
  usernameRegex,
  emailRegex,
  passRegex,
  addressRegex,
  phoneRegex,
  useResendOtpTimer,
};
