import { useState } from "react";
import { Link } from "react-router-dom";
import { useLogin } from "../hooks/useLogin";
import { FcGoogle } from "react-icons/fc";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { isPending, loginWithEmailandPassword, loginWithGoogle } = useLogin();
  const handleSubmit = (e) => {
    e.preventDefault();
    loginWithEmailandPassword(email, password);
  };
  return (
    <main>
      <section className="h-screen grid place-items-center">
        <form onSubmit={handleSubmit} className="w-96 mx-auto">
          <h1 className="text-3xl font-medium mb-5">Login</h1>
          <label className="flex flex-col gap-1 mb-5">
            <span>Email:</span>
            <input
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className="input w-full"
              placeholder="johndoe@gmail.com"
              required
            />
          </label>
          <label className="flex flex-col gap-1 mb-5">
            <span>Password:</span>
            <input
              type="password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              className="input w-full"
              placeholder="John Doe"
              required
            />
          </label>
          {!isPending && (
            <button type="submit" className="btn btn-primary mt-4 w-full">
              Login
            </button>
          )}
          {isPending && (
            <button
              type="submit"
              disabled
              className="btn btn-primary mt-4 w-full"
            >
              Loging ...
            </button>
          )}
          <p className="text-center my-4">Or continue with</p>
          <div className="flex mt-5 justify-center w-full">
            <button
              type="button"
              className="btn btn-outline"
              onClick={loginWithGoogle}
            >
              <FcGoogle className="text-3xl" />
            </button>
          </div>
          <p className="mt-4 text-center">
            Don't have an account?{" "}
            <span className="text-blue-500 font-medium">
              <Link to="/register">Register</Link>
            </span>
          </p>
        </form>
      </section>
    </main>
  );
}

export default Login;
