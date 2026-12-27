import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
} from "lucide-react";

import { useAuth } from "../../contexts/AuthContext";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";

export const Login = () => {
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    resetField,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data) => {
    setErrorMsg("");

    try {
      await login(data);

      navigate("/dashboard");
    } catch (err) {
      console.error(err);

      setErrorMsg(
        err?.message ||
        err?.error ||
        err?.response?.data?.message ||
        "Invalid email or password"
      );

      resetField("password");
    }
  };

  return (
    <div className="space-y-6">

      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
          Sign In to CryptoArena
        </h2>

        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          Access your portfolio, paper trading, alerts and AI chat.
        </p>
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs font-semibold text-red-500">
          {errorMsg}
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
      >

        <Input
          label="Email"
          type="email"
          icon={Mail}
          placeholder="example@gmail.com"
          error={errors.email?.message}
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Enter a valid email",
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
            })}
          />

          <button
            type="button"
            className="absolute right-3 top-8"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4 text-slate-500" />
            ) : (
              <Eye className="h-4 w-4 text-slate-500" />
            )}
          </button>

        </div>

        <div className="flex items-center justify-between text-xs">

          <label className="flex items-center gap-2 cursor-pointer">

            <input type="checkbox" />

            Remember me

          </label>

          <NavLink
            to="/forgot-password"
            className="text-emerald-500 hover:underline"
          >
            Forgot Password?
          </NavLink>

        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          isLoading={loading}
          icon={LogIn}
        >
          Sign In
        </Button>

      </form>

      <p className="text-center text-xs text-slate-500">

        Don't have an account?{" "}

        <NavLink
          to="/register"
          className="font-semibold text-emerald-500 hover:underline"
        >
          Create Account
        </NavLink>

      </p>

    </div>
  );
};