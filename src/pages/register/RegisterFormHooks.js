import { useCallback, useState } from "react";
import { getLocalStorageSafe, setLocalStorage } from "../../store/AuthStore";
import { useNavigate } from "react-router-dom";
import {
  addressRegex,
  emailRegex,
  passRegex,
  phoneRegex,
  usernameRegex,
  useResendOtpTimer,
} from "../../utils/Utility";
import { Network } from "../../api/Network";
import { toast } from "sonner";

const RegisterFormHooks = () => {
  const { timeLeft, canResend, startTimer } = useResendOtpTimer(60);

  const EMPTYDATA = {
    name: "",
    email: "",
    address: "",
    contact: "",
    password: "",
    businessName: "",
  };

  const navigate = useNavigate();
  const userInfo = getLocalStorageSafe("userData");

  const [otp, setOtp] = useState("");
  const [otpField, setOtpField] = useState(false);

  const [formData, setFormData] = useState(EMPTYDATA);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [OTPLoading, setOTPLoading] = useState(false);

  const [otpVerified, setOtpVerified] = useState(false);

  const togglePass = () => setShowPassword((p) => !p);
  const toggleConPass = () => setShowConfirmPassword((p) => !p);

  const handleConfirmPassword = useCallback((e) => {
    setConfirmPassword(e.target.value);
    setErrors((prev) => ({ ...prev, confirmPassword: null }));
  }, []);

  const handleInput = useCallback((e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: null }));
  }, []);

  const validateForm = useCallback(() => {
    const newErrors = {};
    const { businessName, name, contact, email, password, address } = formData;

    if (!businessName.trim())
      newErrors.businessName = "Business name is required";
    else if (!usernameRegex.test(businessName))
      newErrors.businessName = "Invalid business name";

    if (!name.trim()) newErrors.name = "Owner name is required";
    else if (!usernameRegex.test(name)) newErrors.name = "Invalid owner name";

    if (!contact.trim()) newErrors.contact = "Contact is required";
    else if (!phoneRegex.test(contact))
      newErrors.contact = "Invalid contact number";

    if (!email) newErrors.email = "Email is required";
    else if (!emailRegex.test(email)) newErrors.email = "Invalid email format";

    if (!password) newErrors.password = "Password is required";
    else if (!passRegex.test(password))
      newErrors.password =
        "Minimum 6 characters with number & special character";

    if (!confirmPassword)
      newErrors.confirmPassword = "Confirm password is required";
    else if (password !== confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    if (!address.trim()) newErrors.address = "Address is required";
    else if (!addressRegex.test(address))
      newErrors.address = "Invalid address format";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData, confirmPassword]);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      if (!validateForm()) return;
      if (!otpVerified) {
        setErrors((p) => ({ ...p, email: "Please verify email" }));
        return;
      }

      setLoading(true);
      try {
        const res = await Network("POST", "admin/register", formData);
        if (res.status) {
          setLocalStorage("userData", { ...res.data });

          navigate("/plans", { replace: true });
        }
      } catch (error) {
        toast.error("Registration failed. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [validateForm, otpVerified, formData, navigate],
  );

  const handleSendOtp = useCallback(
    async (e) => {
      e.preventDefault();
      if (otpVerified || OTPLoading || !canResend) return;

      if (errors.email !== "") setErrors((p) => ({ ...p, email: null }));

      if (!formData.email)
        return setErrors((p) => ({ ...p, email: "Email is required" }));
      if (!emailRegex.test(formData.email))
        return setErrors((p) => ({ ...p, email: "Invalid email format" }));

      setOTPLoading(true);

      try {
        const res = await Network("POST", "admin/send-registration-otp", {
          email: formData?.email,
        });
        if (res?.status) {
          if (res?.data?.isEmailVerified) {
            setOtpVerified(true);
            return;
          }
          setOtpField(true);
          startTimer();
        }
      } catch (error) {
        toast.error("Failed to send OTP. Please try again.");
      } finally {
        setOTPLoading(false);
      }
    },
    [
      formData.email,
      canResend,
      otpVerified,
      OTPLoading,
      otpField,
      errors.email,
      startTimer,
    ],
  );

  const handleVerifyOtp = useCallback(
    async (e) => {
      if (loading || otp.length !== 6) return;

      if (timeLeft === 0) {
        setErrors((p) => ({ ...p, otp: "OTP expired. Please resend." }));
        toast.error("OTP expired. Please resend.");
        return;
      }

      setOTPLoading(true);

      try {
        const res = await Network("POST", "admin/verify-registration-otp", {
          email: formData.email,
          otp,
        });

        if (res?.status) {
          setOtpVerified(true);
          setOtpField(false);
        } else {
          toast.error(res?.error || "Invalid OTP");
        }
      } catch (error) {
        toast.error("Verification failed. Please try again.");
      } finally {
        setOTPLoading(false);
      }
    },
    [formData.email, otp, loading, timeLeft],
  );

  return {
    otp,
    errors,
    loading,
    timeLeft,
    userInfo,
    formData,
    otpField,
    canResend,
    OTPLoading,
    otpVerified,
    showPassword,
    confirmPassword,
    showConfirmPassword,

    setOtp,
    togglePass,
    handleInput,
    handleSubmit,
    toggleConPass,
    handleSendOtp,
    handleVerifyOtp,
    handleConfirmPassword,
  };
};

export default RegisterFormHooks;
