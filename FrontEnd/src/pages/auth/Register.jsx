import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { User, Mail, Lock, Phone, Eye, EyeOff, UserPlus, Image as ImageIcon, } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../../contexts/AuthContext";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";

const AVATARS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250",
];

export const Register = () => {
  const { register: registerAuth, loading } = useAuth();

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0]);
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const passwordVal = watch("password");

  const onSubmit = async (data) => {
    setErrorMsg("");

    try {
      await registerAuth({
        userName: data.userName,
        email: data.email,
        password: data.password,
        phoneNo: data.phoneNo,
        profileImage: selectedAvatar,
      });

      toast.success("Registration successful! Please login.");

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      setErrorMsg(
        err.message ||
        err.error ||
        "Registration failed. Please try again."
      );
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
          Create Account
        </h2>

        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          Join CryptoArena and start your paper trading journey.
        </p>
      </div>

      {errorMsg && (
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-semibold">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        <Input
          label="Username"
          type="text"
          icon={User}
          placeholder="Enter username"
          error={errors.userName?.message}
          {...register("userName", {
            required: "Username is required",
          })}
        />

        <Input
          label="Email Address"
          type="email"
          icon={Mail}
          placeholder="test@gmail.com"
          error={errors.email?.message}
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Invalid email address",
            },
          })}
        />

        <Input
          label="Phone Number"
          type="tel"
          icon={Phone}
          placeholder="9876543210"
          error={errors.phoneNo?.message}
          {...register("phoneNo", {
            required: "Phone number is required",
            pattern: {
              value: /^[6-9]\d{9}$/,
              message: "Enter a valid 10-digit phone number",
            },
          })}
        />

        <div className="relative">
          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            icon={Lock}
            placeholder="********"
            error={errors.password?.message}
            {...register("password", {
              required: "Password is required",
              pattern: {
                value:
                  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
                message:
                  "Must contain uppercase, lowercase, number & special character",
              },
            })}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-8 text-slate-500 hover:text-slate-700"
          >
            {showPassword ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        </div>

        <Input
          label="Confirm Password"
          type="password"
          icon={Lock}
          placeholder="********"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword", {
            required: "Please confirm password",
            validate: (value) =>
              value === passwordVal || "Passwords do not match",
          })}
        />

        {/* Avatar */}

        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-emerald-500" />
            Choose Profile Avatar
          </label>

          <div className="flex gap-3">
            {AVATARS.map((url, index) => (
              <img
                key={index}
                src={url}
                alt=""
                onClick={() => setSelectedAvatar(url)}
                className={`w-12 h-12 rounded-full object-cover cursor-pointer border-2 transition ${selectedAvatar === url
                  ? "border-emerald-500 scale-105"
                  : "border-slate-300 dark:border-slate-700 opacity-70"
                  }`}
              />
            ))}
          </div>
        </div>

        <label className="flex gap-2 text-xs text-slate-600 dark:text-slate-400">
          <input type="checkbox" required />
          I agree to the Terms & Privacy Policy.
        </label>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          isLoading={loading}
          icon={UserPlus}
        >
          Create Account
        </Button>
      </form>

      <p className="text-center text-xs text-slate-600 dark:text-slate-400">
        Already have an account?{" "}
        <NavLink
          to="/login"
          className="font-semibold text-emerald-500 hover:underline"
        >
          Sign In
        </NavLink>
      </p>
    </div>
  );
};