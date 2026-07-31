import React, { useState } from "react";
import background from "../assets/background.jpg";
import logo from "../assets/logo.png";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      email === "maham12@gmail.com" &&
      password === "1234"
    ) {
      navigate("/dashboard");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div
      className="relative min-h-screen bg-cover bg-center flex items-center justify-center px-4"
      style={{ backgroundImage: `url(${background})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Logo */}
      <div className="absolute top-4 left-4 sm:top-6 sm:left-8 z-20">
        <img
          src={logo}
          alt="Logo"
          className="w-20 sm:w-24 md:w-28 object-contain"
        />
      </div>

      {/* Login Box */}
   {/* Login Box */}
  <div className="relative z-15 w-[620px] sm:w-[540px] h-[390px] rounded-2xl bg-[#3DDED0]/35 backdrop-blur-lg border border-white/30 shadow-2xl p-7">
  <h1 className="text-2xl sm:text-3xl font-bold text-center text-white mb-5">
    Login
  </h1>

  <form onSubmit={handleLogin}>
    {/* Email */}
    <div className="mb-4">
      <label className="block text-white font-semibold mb-2">
        Email Address
      </label>

      <div className="relative">
        <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700 text-base" />

        <input
          type="email"
          placeholder="alma.lawson@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-full border border-white/70 bg-transparent py-2.5 pl-12 pr-4 text-black placeholder-white outline-none focus:border-white"
        />
      </div>
    </div>

    {/* Password */}
    <div className="mb-5">
      <label className="block text-white font-semibold mb-2">
        Password
      </label>

      <div className="relative">
        <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700 text-base" />

        <input
          type={showPassword ? "text" : "password"}
          placeholder="**********"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-full border border-white/70 bg-transparent py-2.5 pl-12 pr-12 text-black placeholder-white outline-none focus:border-white"
        />

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-700"
        >
          {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
        </button>
      </div>
    </div>

    {/* Login Button */}
    <button
      type="submit"
        className="block mx-auto w-[370px] rounded-full bg-amber-500 py-3.5 text-base font-semibold text-white hover:bg-amber-600 duration-300"

    >
      Login
    </button>
  </form>
</div>
    </div>
  );
};

export default Login;