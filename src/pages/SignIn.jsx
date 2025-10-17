import React, { useState } from "react";
import { Link } from "react-router";
import { FaEye } from "react-icons/fa";
import { IoIosEyeOff } from "react-icons/io";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase.init";
import { toast } from "react-toastify";
const SignIn = () => {
  const [user, setUser] = useState(null);
  const [show, setShow] = useState(false);
  const handleSignIn = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    signInWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log(result);
        setUser(result.user);
        toast.success("Sign in successful!");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };
  console.log(user);
  const handleSignOut = (e) => {
    e.preventDefault();
  };
  return (
    <div className="flex justify-center my-5">
      {user ? (
        <div className="text-centers space-y-3">
          <img
            className="h-20 w-20 rounded-full mx-auto"
            src={user?.photoURL || "https://via.placeholder.com/88"}
            alt=""
          />
          <h2 className="text-xl font-semibold mb-2 text-center">
            {user?.displayName}
          </h2>
          <p className="text-black/80">{user?.email}</p>
          <div className="text-center">
            <button className="btn " onClick={handleSignOut}>
              Sign Out
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSignIn}>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
            <legend className="fieldset-legend text-center text-2xl">
              Sign In
            </legend>

            <label className="label">Email</label>
            <input
              name="email"
              type="email"
              className="input"
              placeholder="Email"
            />

            <label className="label">Password</label>
            <input
              name="password"
              type={show ? "text" : "password"}
              className="input"
              placeholder="Password"
            />
            <span
              onClick={() => setShow(!show)}
              className="relative bottom-8 left-65 text-md cursor-pointer"
            >
              {show ? <FaEye /> : <IoIosEyeOff />}
            </span>

            <button className="btn btn-neutral mt-4">Sign In</button>
            <p className="py-3 text-[15px]">
              Did not have an Account{" "}
              <Link className="text-blue-500 underline" to="/signup">
                Sign Up
              </Link>
            </p>
          </fieldset>
        </form>
      )}
    </div>
  );
};

export default SignIn;
