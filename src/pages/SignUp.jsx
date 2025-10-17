import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase.init";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link } from "react-router";
import { FaEye } from "react-icons/fa";
import { IoIosEyeOff } from "react-icons/io";

const SignUp = () => {
  const [show, setShow] = useState(false);

  const handleSignUp = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(password)) {
      toast.error(
        "Password must include uppercase, lowercase, number, and special character."
      );
      return;
    }
    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log(result);
        toast.success("Sign up successful!");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  return (
    <div className="flex justify-center">
      <form onSubmit={handleSignUp}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <legend className="fieldset-legend text-2xl text-center my-5">
            Sign Up
          </legend>

          <label className="label">Email</label>
          <input
            name="email"
            type="email"
            className="input"
            placeholder="Email"
            required
          />

          <label className="label">Password</label>
          <input
            name="password"
            type={show ? "text" : "password"}
            className="input"
            placeholder="Password"
            required
          />
          <span
            onClick={() => setShow(!show)}
            className="relative bottom-8 left-65 text-md cursor-pointer"
          >
            {show ? <FaEye /> : <IoIosEyeOff />}
          </span>
          <button type="submit" className="btn btn-neutral mt-4">
            Sign Up
          </button>
          <p className="py-3 text-[15px]">
            Already have an Account{" "}
            <Link className="text-blue-500 underline" to="/signin">
              SignIn
            </Link>
          </p>
        </fieldset>
      </form>
    </div>
  );
};

export default SignUp;
