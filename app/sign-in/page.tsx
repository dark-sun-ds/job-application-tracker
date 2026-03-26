"use client";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/const/routes";
import { signIn } from "@/lib/auth/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    e.stopPropagation();
    setError("");
    setLoading(true);

    try {
      const res = await signIn.email({
        email,
        password,
      });
      if (res.error) {
        setError(res.error.message ?? "Failed to sign in");
      } else {
        router.push(ROUTES.DASHBOARD);
        router.refresh();
      }
    } catch (err) {
      setError("An error occurred while signing in. Please try again.");
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="flex min-h-[calc(100vh-81px)] items-center justify-center bg-white p-4">
      <div className="w-full max-w-md border p-5 border-gray-200 rounded-lg shadow-lg">
        <div className="">
          <h1 className="text-3xl font-bold mb-4">Sign In</h1>
          <p className="text-gray-600 mb-5">Sign in to your account.</p>
        </div>
        <form onSubmit={handleSubmit}>
          {error && (
            <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
              {error}
            </div>
          )}
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
            />
            <label
              htmlFor="password"
              className="block text-sm font-medium mb-1"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your password"
            />
          </div>

          <Button
            disabled={loading}
            type="submit"
            className="w-full"
          >
            {loading ? "Signing in..." : "Sign In"}
          </Button>

          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <Link
                href={ROUTES.SIGN_UP}
                className="text-primary hover:underline"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignIn;
