import { useState } from "react";
import { Link } from "react-router-dom";
import { useRegister } from "../hooks/useRegister";
import { FcGoogle } from "react-icons/fc";

function Register() {
  const { isPending, registerWithEmail, registerWithGoogle } = useRegister();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    registerWithEmail(name, photoURL, email, password);
  };
  return (
    <main>
      <section className="h-screen grid place-items-center">
        <form onSubmit={handleSubmit} className="w-96 mx-auto">
          <h1 className="text-3xl font-medium mb-5">Register</h1>
          <label className="flex flex-col gap-1 mb-5">
            <span>Name:</span>
            <input
              type="text"
              onChange={(e) => setName(e.target.value)}
              value={name}
              className="input w-full"
              placeholder="John Doe"
              required
            />
          </label>
          <label className="flex flex-col gap-1 mb-5">
            <span>Photo URL:</span>
            <input
              type="url"
              onChange={(e) => setPhotoURL(e.target.value)}
              value={photoURL}
              className="input w-full"
              placeholder="your image URL"
              required
            />
          </label>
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
              placeholder="*********"
              required
            />
          </label>

          {!isPending && (
            <button type="submit" className="btn btn-primary mt-4 w-full">
              Register
            </button>
          )}
          {isPending && (
            <button
              type="submit"
              disabled
              className="btn btn-primary mt-4 w-full"
            >
              Registering ...
            </button>
          )}
          <p className="text-center my-4">Or continue with</p>
          <div className="flex mt-5 justify-center w-full">
            <button
              onClick={registerWithGoogle}
              type="button"
              className="btn btn-outline"
            >
              <FcGoogle className="text-3xl" />
            </button>
          </div>

          <p className="mt-4 text-center">
            Already have an account?{" "}
            <span className="text-blue-500 font-medium">
              <Link to="/login">Login</Link>
            </span>
          </p>
        </form>
      </section>
    </main>
  );
}

export default Register;
