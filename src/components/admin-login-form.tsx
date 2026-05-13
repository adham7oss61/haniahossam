"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { loginSchema } from "@/lib/validation";

type LoginValues = z.infer<typeof loginSchema>;

export function AdminLoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "admin@haniahossam.local",
      password: "",
    },
  });

  async function onSubmit(values: LoginValues) {
    setError("");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      const body = await response.json();
      setError(body.error || "Invalid login.");
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="clay-card grid gap-4 bg-white p-6">
      <label className="grid gap-2 text-sm font-black">
        Email
        <input className="form-field" type="email" {...register("email")} />
        {errors.email ? <span className="text-xs text-red-700">{errors.email.message}</span> : null}
      </label>
      <label className="grid gap-2 text-sm font-black">
        Password
        <input className="form-field" type="password" {...register("password")} />
        {errors.password ? (
          <span className="text-xs text-red-700">{errors.password.message}</span>
        ) : null}
      </label>
      {error ? (
        <p className="rounded-2xl border-2 border-black bg-[var(--pink)] p-3 text-sm font-black">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={isSubmitting}
        className="squishy-button justify-center bg-[var(--yellow)]"
      >
        {isSubmitting ? <Loader2 className="animate-spin" size={18} /> : null}
        Login
      </button>
    </form>
  );
}
