import { useState } from "react";
import { FaEllipsisV } from "react-icons/fa";

const CompanyCard = ({
  image,
  name,
  email,
  status,
  plan,
}) => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden relative">

      {/* Status Badge */}
      <span
        className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-medium border z-10 ${
          status === "Approved"
            ? "bg-lime-100 text-lime-700 border-lime-400"
            : "bg-red-100 text-red-600 border-red-400"
        }`}
      >
        {status}
      </span>

      {/* Three Dot Menu */}
      <div className="absolute top-3 right-3 z-10">

        <button
          onClick={() => setShowMenu(!showMenu)}
          className="w-7 h-7 rounded-full bg-white flex items-center justify-center shadow"
        >
          <FaEllipsisV className="text-gray-600 text-sm" />
        </button>

        {showMenu && (
          <div className="absolute right-0 mt-2 bg-white rounded-lg shadow-lg w-32 overflow-hidden">

            <button
              className="w-full text-left px-4 py-2 hover:bg-gray-100"
            >
              View
            </button>

            <button
              className="w-full text-left px-4 py-2 hover:bg-gray-100"
            >
              Edit
            </button>

            <button
              className="w-full text-left px-4 py-2 text-red-500 hover:bg-red-50"
            >
              Delete
            </button>

          </div>
        )}

      </div>

      {/* Company Image */}
      <div className="relative">

        <img
          src={image}
          alt={name}
          className="w-full h-59 object-cover"
        />

        {/* Plan Badge */}
        <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-3 py-1 rounded-full">
          {plan} Plan
        </span>

      </div>

      {/* Company Details */}
      <div className="p-4">

        <h2 className="font-semibold text-lg text-gray-800">
          {name}
        </h2>

        <p className="text-gray-500 text-sm mt-1">
          {email}
        </p>

      </div>

    </div>
  );
};

export default CompanyCard;