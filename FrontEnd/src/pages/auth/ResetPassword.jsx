import React, { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Lock, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";

import { useAuth } from "../../contexts/AuthContext";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";

export const ResetPassword = () => {

    const { resetPassword, loading } = useAuth();

    const navigate = useNavigate();

    const [searchParams] = useSearchParams();

    const token = searchParams.get("token");

    const [showPassword, setShowPassword] = useState(false);

    const [errorMsg, setErrorMsg] = useState("");

    const {

        register,

        handleSubmit,

        watch,

        formState: { errors },

    } = useForm();

    const password = watch("password");

    const onSubmit = async (data) => {

        try {

            await resetPassword({

                token,

                password: data.password,

            });

            toast.success("Password reset successfully!");

            setTimeout(() => {

                navigate("/login");

            }, 1500);

        } catch (err) {

            setErrorMsg(

                err.message ||

                err.error ||

                "Unable to reset password."

            );

        }

    };

    return (

        <div className="space-y-6">

            <div>

                <h2 className="text-2xl font-bold">

                    Reset Password

                </h2>

                <p className="text-sm text-slate-500">

                    Enter your new password.

                </p>

            </div>

            {errorMsg && (

                <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-red-500">

                    {errorMsg}

                </div>

            )}

            <form

                onSubmit={handleSubmit(onSubmit)}

                className="space-y-4"

            >

                <div className="relative">

                    <Input

                        label="New Password"

                        icon={Lock}

                        type={showPassword ? "text" : "password"}

                        {...register("password", {

                            required: "Password is required",

                        })}

                        error={errors.password?.message}

                    />

                    <button

                        type="button"

                        onClick={() =>

                            setShowPassword(!showPassword)

                        }

                        className="absolute right-3 top-8"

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

                    icon={Lock}

                    type="password"

                    {...register("confirmPassword", {

                        validate: value =>

                            value === password ||

                            "Passwords do not match",

                    })}

                    error={errors.confirmPassword?.message}

                />

                <Button

                    type="submit"

                    className="w-full"

                    isLoading={loading}

                >

                    Reset Password

                </Button>

            </form>

        </div>

    );

};