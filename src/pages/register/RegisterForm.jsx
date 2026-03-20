import { passHide, passOpen } from "../../assets";
import Input from "../../components/Input";
import { Spinner } from "../../../components/ui/spinner";
import { cn } from "../../lib/utils";

import {
  InputOTP,
  InputOTPSlot,
  InputOTPGroup,
} from "../../../components/ui/input-otp";

import { REGEXP_ONLY_DIGITS } from "input-otp";
import { Check } from "lucide-react";
import RegisterFormHooks from "./RegisterFormHooks";

const RegisterForm = ({ onChange }) => {
  const {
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
  } = RegisterFormHooks();
  return (
    <div>
      <h1 className="text-3xl font-semibold text-gray-900 mb-1">
        Get Started Now
      </h1>

      <p className="text-sm text-gray-500 mb-8">
        Create your account to purchase plan
      </p>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input
          name="businessName"
          placeholder="Business Name"
          value={formData.businessName}
          onChange={handleInput}
          error={errors.businessName}
          required
        />

        <Input
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleInput}
          error={errors.name}
          required
        />

        <Input
          type="tel"
          name="contact"
          placeholder="Contact"
          value={formData.contact}
          onChange={handleInput}
          error={errors.contact}
          required
        />

        <div className="flex items-start gap-2">
          <Input
            type="email"
            name="email"
            placeholder="Email address"
            value={formData.email}
            onChange={handleInput}
            error={errors.email}
            required
            disabled={otpVerified}
            endText={
              otpVerified && <Check className="size-4 text-emerald-500 mr-2" />
            }
          />
          <button
            type="button"
            className={cn(
              "border py-1.5 w-25 h-9.5 flex justify-center items-center rounded-md border-gray-300 cursor-pointer",
              "hover:border-gray-400/60 active:scale-[0.98]",
            )}
            onClick={handleSendOtp}
            disabled={userInfo?.otpVerified}
          >
            <span className="text-nowrap text-xs font-medium">
              {/* <Spinner /> */}
              {otpVerified ? (
                "Verified"
              ) : OTPLoading ? (
                <Spinner className="my-px" />
              ) : (
                "Send OTP"
              )}
            </span>
          </button>
        </div>

        {otpField && (
          <div className="flex flex-col gap-4">
            <div className="flex justify-center">
              <InputOTP
                value={otp}
                onChange={setOtp}
                onComplete={() => handleVerifyOtp()}
                maxLength={6}
                pattern={REGEXP_ONLY_DIGITS}
              >
                <InputOTPGroup className="gap-3">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <InputOTPSlot key={i} index={i} />
                  ))}
                </InputOTPGroup>
              </InputOTP>
            </div>

            <p className="text-xs text-center">
              {canResend ? (
                <div className="flex flex-col gap-1">
                  <span className="text-red-500 font-medium">OTP expired</span>
                  <span
                    onClick={handleSendOtp}
                    className="underline cursor-pointer text-green-700"
                  >
                    Resend OTP
                  </span>
                </div>
              ) : (
                <span className="text-gray-500">Resend OTP in {timeLeft}s</span>
              )}
            </p>
          </div>
        )}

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

        <Input
          type={showConfirmPassword ? "text" : "password"}
          placeholder="Confirm Password"
          icon={showConfirmPassword ? passHide : passOpen}
          onClick={toggleConPass}
          value={confirmPassword}
          onChange={handleConfirmPassword}
          error={errors.confirmPassword}
          password
          required
        />

        <Input
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleInput}
          error={errors.address}
          required
        />

        <button
          type="submit"
          className={cn(
            "w-full rounded-md bg-green-700 py-2 text-md font-medium text-white flex justify-center",
            "transition cursor-pointer active:scale-[0.98]",
            loading && "bg-green-600 cursor-not-allowed",
          )}
          disabled={loading}
        >
          {loading ? <Spinner className="my-1" /> : "Register"}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-gray-200" />
        <span className="text-xs text-gray-400">OR</span>
        <div className="h-px flex-1 bg-gray-200" />
      </div>

      <button
        onClick={onChange}
        className={cn(
          "w-full border rounded-md py-2 my-4 text-md flex items-center justify-center relative",
          "hover:border-gray-300 transition active:scale-[0.98] cursor-pointer font-semibold",
        )}
      >
        Login
      </button>
    </div>
  );
};

export default RegisterForm;
