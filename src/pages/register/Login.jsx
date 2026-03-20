import Input from "../../components/Input";
import React, { useCallback, useState } from "react";
import { passHide, passOpen } from "../../assets";
import { Spinner } from "../../../components/ui/spinner";
import { cn } from "../../lib/utils";
import { emailRegex, passRegex } from "../../utils/Utility";
import { useNavigate } from "react-router-dom";
import { setLocalStorage } from "../../store/AuthStore";
import { Network } from "../../api/Network";
import { toast } from "sonner";

const EMPTYDATA = {
  email: "",
  password: "",
};

const Login = ({ onChange }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(EMPTYDATA);
  const [errors, setErrors] = useState({});

  const [showPassword, setShowPassword] = useState(false);
  const togglePass = () => setShowPassword((p) => !p);

  const [loading, setLoading] = useState(false);

  const handleInput = useCallback(
    (e) => {
      const { name, value } = e.target;

      setFormData((prev) => ({ ...prev, [name]: value }));
      setErrors((prev) => ({ ...prev, [name]: null }));
    },
    [formData]
  );

  const validateForm = useCallback(() => {
    const newErrors = {};
    const { email, password } = formData;
    if (!email) newErrors.email = "Email is required";
    else if (!emailRegex.test(email)) newErrors.email = "Invalid email format";

    if (!password) newErrors.password = "Password is required";
    else if (!passRegex.test(password))
      newErrors.password =
        "Minimum 6 characters with number & special character";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      if (!validateForm()) return;

      setLoading(true);

      try {
        const res = await Network("POST", "admin/login", formData);
        if (res?.token || (!res.status && res.isUserRegistered)) {
          setLocalStorage("userData", res.data);

          navigate("/plans", { replace: true });
        } else {
          toast.error("Please register!");
        }
      } catch (error) {
      } finally {
        setLoading(false);
      }
    },
    [formData, validateForm]
  );

  return (
    <div>
      <h1 className="text-3xl font-semibold text-gray-900 mb-1">
        Welcome Back
      </h1>

      <p className="text-sm text-gray-500 mb-8">
        Please enter your details to access your account.
      </p>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input
          type="email"
          name="email"
          placeholder="Email address"
          value={formData.email}
          onChange={handleInput}
          error={errors.email}
          required
        />

        <Input
          type={showPassword ? "text" : "password"}
          name="password"
          placeholder="Password"
          icon={showPassword ? passHide : passOpen}
          onClick={togglePass}
          value={formData.password}
          onChange={handleInput}
          error={errors.password}
          password
          required
        />

        <button
          type="submit"
          className={cn(
            "w-full rounded-md bg-green-700 py-2 text-md font-medium text-white flex justify-center",
            "transition cursor-pointer active:scale-[0.98]",
            loading && "bg-green-600 cursor-not-allowed"
          )}
          disabled={loading}
        >
          {loading ? <Spinner className="my-1" /> : "Login"}
        </button>
      </form>
      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-gray-200" />
        <span className="text-xs text-gray-400">OR</span>
        <div className="h-px flex-1 bg-gray-200" />
      </div>

      <button
        onClick={onChange}
        className="w-full border rounded-md py-2 my-4 text-md flex items-center justify-center relative hover:border-gray-300 transition active:scale-[0.98] cursor-pointer font-semibold "
      >
        Register
      </button>
    </div>
  );
};

export default Login;
