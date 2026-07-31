// import logo2 from "../assets/logo2.png";
// import { Link } from "react-router-dom";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";


// import {
//   FaTachometerAlt,
//   FaUsers,
//   FaBuilding,
//   FaTicketAlt,
//   FaCog,
//   FaChevronDown,
//   FaBoxOpen,
//   FaChartLine,
//   FaSignOutAlt,
//   FaBars,
//   FaTimes,
// } from "react-icons/fa";

// const Navbar = ({ active }) => {
//   const [showDropdown, setShowDropdown] = useState(false);
//   const [showSettings, setShowSettings] = useState(false);
//   const [showMenu, setShowMenu] = useState(false);

// const navigate = useNavigate();

// const [showLogoutModal, setShowLogoutModal] = useState(false);

//   return (
//     <nav className="relative bg-orange-400 rounded-2xl shadow-lg px-4 lg:px-8 py-4">

//       {/* Top Row */}
//       <div className="flex items-center justify-between">

//         {/* Logo */}
//      <div className="flex items-center gap-3">
//   <img
//     src={logo2}
//     alt="Logo"
//     className="h-14 lg:h-16 w-auto object-contain"
//   />
// </div>
//         {/* Hamburger */}
//         <button
//           onClick={() => setShowMenu(!showMenu)}
//           className="lg:hidden text-white text-3xl"
//         >
//           {showMenu ? <FaTimes /> : <FaBars />}
//         </button>

//         {/* Desktop Menu */}
//         <div className="hidden lg:flex items-center gap-6 ml-20 text-sm font-medium">


//                     <Link
//             to="/dashboard"
//             className={`flex items-center gap-2 px-5 py-3 rounded-xl transition ${
//               active === "dashboard"
//                 ? "bg-cyan-500 text-black"
//                 : "text-white hover:text-gray-100"
//             }`}
//           >
//             <FaTachometerAlt />
//             Dashboard
//           </Link>

//           {/* Users */}
//           <div className="relative">
//             <button
//               onClick={() => setShowDropdown(!showDropdown)}
//               className={`flex items-center gap-2 px-5 py-3 rounded-xl transition ${
//                 active === "users"
//                   ? "bg-cyan-500 text-black"
//                   : "text-white hover:text-gray-100"
//               }`}
//             >
//               <FaUsers />
//               Users
//               <FaChevronDown className="text-xs" />
//             </button>

//             {showDropdown && (
//               <div className="absolute top-14 left-0 w-48 bg-white rounded-xl shadow-lg overflow-hidden z-50">
//                 <Link
//                   to="/users"
//                   className="block px-4 py-2 text-sm hover:bg-cyan-100"
//                   onClick={() => setShowDropdown(false)}
//                 >
//                   All Users
//                 </Link>

//                 <Link
//                   to="/active-users"
//                   className="block px-4 py-2 text-sm hover:bg-cyan-100"
//                   onClick={() => setShowDropdown(false)}
//                 >
//                   Active Users
//                 </Link>

//                 <Link
//                   to="/block-users"
//                   className="block px-4 py-2 text-sm hover:bg-cyan-100"
//                   onClick={() => setShowDropdown(false)}
//                 >
//                   Block Users
//                 </Link>
//               </div>
//             )}
//           </div>

//           <Link
//             to="/company"
//             className={`flex items-center gap-2 px-5 py-3 rounded-xl transition ${
//               active === "company"
//                 ? "bg-cyan-500 text-black"
//                 : "text-white hover:text-gray-100"
//             }`}
//           >
//             <FaBuilding />
//             Company
//           </Link>

//           <Link
//             to="/vouchers"
//             className={`flex items-center gap-2 px-5 py-3 rounded-xl transition ${
//               active === "vouchers"
//                 ? "bg-cyan-500 text-black"
//                 : "text-white hover:text-gray-100"
//             }`}
//           >
//             <FaTicketAlt />
//             Vouchers
//           </Link>

//           {/* Settings */}
//           <div className="relative">
//             <button
//               onClick={() => setShowSettings(!showSettings)}
//               className={`flex items-center gap-2 px-5 py-3 rounded-xl transition ${
//                 active === "packages" ||
//                 active === "revenue" ||
//                 active === "settings"
//                   ? "bg-white text-black"
//                   : "text-white hover:text-gray-100"
//               }`}
//             >
//               <FaCog />
//               Settings
//               <FaChevronDown className="text-xs" />
//             </button>

//             {showSettings && (
//               <div className="absolute top-14 right-0 w-44 bg-white rounded-xl shadow-lg overflow-hidden z-50">
//                 <Link
//                   to="/packages"
//                   className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-100"
//                   onClick={() => setShowSettings(false)}
//                 >
//                   <FaBoxOpen />
//                   Packages
//                 </Link>

//                 <Link
//                   to="/revenue"
//                   className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-100"
//                   onClick={() => setShowSettings(false)}
//                 >
//                   <FaChartLine />
//                   Revenue
//                 </Link>

//                       <button
//             onClick={() => {
//               setShowSettings(false);
//               setShowLogoutModal(true);
//             }}
//             className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-red-50 text-red-600"
//           >
//             <FaSignOutAlt />
//             Logout
//           </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
 
//        {/* Mobile Menu */}
//       {showMenu && (
//         <>
//           {/* Overlay */}
//           <div
//             className="fixed inset-0 bg-black/40 z-40 lg:hidden"
//             onClick={() => setShowMenu(false)}
//           ></div>

//           {/* Sidebar */}
//           <div className="fixed top-0 left-0 h-full w-[85%] max-w-[360px] bg-white shadow-2xl z-50 lg:hidden overflow-y-auto transition-all duration-300">

//             {/* Header */}
//             <div className="flex justify-between items-center px-6 py-5 border-b">

//               <h2 className="text-2xl font-bold text-gray-800">
//                 Seaside
//               </h2>

//               <button
//                 onClick={() => setShowMenu(false)}
//                 className="text-3xl text-gray-800"
//               >
//                 <FaBars />
//               </button>

//             </div>

//             {/* Menu Items */}
//             <div className="flex flex-col p-6 space-y-3">

//               <Link
//                 to="/dashboard"
//                 onClick={() => setShowMenu(false)}
//                 className="py-3 text-xl font-bold text-gray-800 hover:text-orange-500 transition"
//               >
//                 Dashboard
//               </Link>

//               {/* Users */}
//               <button
//                 onClick={() => setShowDropdown(!showDropdown)}
//                 className="flex justify-between items-center py-3 text-xl font-bold text-gray-800 hover:text-orange-500 transition"
//               >
//                 Users
//                 <FaChevronDown />
//               </button>

//               {showDropdown && (
//                 <div className="ml-6 flex flex-col gap-3 mb-2 text-base font-semibold text-gray-700">

//                   <Link
//                     to="/users"
//                     onClick={() => setShowMenu(false)}
//                   >
//                     All Users
//                   </Link>

//                   <Link
//                     to="/active-users"
//                     onClick={() => setShowMenu(false)}
//                   >
//                     Active Users
//                   </Link>

//                   <Link
//                     to="/block-users"
//                     onClick={() => setShowMenu(false)}
//                   >
//                     Block Users
//                   </Link>

//                 </div>
//               )}

//               <Link
//                 to="/company"
//                 onClick={() => setShowMenu(false)}
//                 className="py-3 text-xl font-bold text-gray-800 hover:text-orange-500 transition"
//               >
//                 Company
//               </Link>

//               <Link
//                 to="/vouchers"
//                 onClick={() => setShowMenu(false)}
//                 className="py-3 text-xl font-bold text-gray-800 hover:text-orange-500 transition"
//               >
//                 Vouchers
//               </Link>

//               {/* Settings */}
//               <button
//                 onClick={() => setShowSettings(!showSettings)}
//                 className="flex justify-between items-center py-3 text-xl font-bold text-gray-800 hover:text-orange-500 transition"
//               >
//                 Settings
//                 <FaChevronDown />
//               </button>

//               {showSettings && (
//                 <div className="ml-6 flex flex-col gap-3 text-base font-semibold text-gray-700">

//                   <Link
//                     to="/packages"
//                     onClick={() => setShowMenu(false)}
//                   >
//                     Packages
//                   </Link>

//                   <Link
//                     to="/revenue"
//                     onClick={() => setShowMenu(false)}
//                   >
//                     Revenue
//                   </Link>

//                         <button
//           onClick={() => {
//             setShowSettings(false);
//             setShowLogoutModal(true);
//           }}
//           className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-red-50 text-red-600"
//         >
//           <FaSignOutAlt />
//           Logout
//         </button>

//                 </div>
//               )}

//             </div>
//           </div>
         
//         </>
//       )}
//        {showLogoutModal && (
//   <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-[999]">

//     <div className="bg-white rounded-2xl w-[420px] relative pt-16 pb-8 px-8 text-center">

//       {/* Top Icon */}
//       <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-red-500 rounded-full border-4 border-white flex items-center justify-center shadow-lg">
//         <FaSignOutAlt className="text-white text-4xl" />
//       </div>

//       <h2 className="text-3xl font-semibold mt-2">
//         Logout
//       </h2>

//       <p className="text-gray-500 mt-4 leading-7">
//         If logged out, you will not be able to receive shift
//         notifications to your phone.
//         <br />
//         Are you sure you want to continue logging out?
//       </p>

//       <hr className="my-6" />

//       <div className="flex justify-center gap-5">

//         <button
//           onClick={() => setShowLogoutModal(false)}
//           className="border border-gray-300 rounded-full px-10 py-3 hover:bg-gray-100"
//         >
//           Cancel
//         </button>

//         <button
//           onClick={() => navigate("/")}
//           className="bg-red-500 hover:bg-red-600 text-white rounded-full px-10 py-3"
//         >
//           Logout
//         </button>

//       </div>

//     </div>

//   </div>
// )}
//     </nav>
//   );
// };

// export default Navbar;








import logo2 from "../assets/logo2.png";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


import {
  FaTachometerAlt,
  FaUsers,
  FaBuilding,
  FaTicketAlt,
  FaCog,
  FaChevronDown,
  FaBoxOpen,
  FaChartLine,
  FaSignOutAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const Navbar = ({ active }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

const navigate = useNavigate();

const [showLogoutModal, setShowLogoutModal] = useState(false);

  return (
<nav className="relative z-50 bg-orange-400 rounded-2xl shadow-lg px-4 lg:px-8 py-4">
      {/* Top Row */}
      <div className="flex items-center justify-between">

        {/* Logo */}
     <div className="flex items-center gap-3">
  <img
    src={logo2}
    alt="Logo"
    className="h-14 lg:h-16 w-auto object-contain"
  />
</div>
        {/* Hamburger */}
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="lg:hidden text-white text-3xl"
        >
          {showMenu ? <FaTimes /> : <FaBars />}
        </button>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-6 text-sm font-medium absolute left-1/2 -translate-x-1/2">


                    <Link
            to="/dashboard"
            className={`flex items-center gap-2 px-5 py-3 rounded-xl transition ${
              active === "dashboard"
                ? "bg-cyan-500 text-black"
                : "text-white hover:text-gray-100"
            }`}
          >
            <FaTachometerAlt />
            Dashboard
          </Link>

          {/* Users */}
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl transition ${
                active === "users"
                  ? "bg-cyan-500 text-black"
                  : "text-white hover:text-gray-100"
              }`}
            >
              <FaUsers />
              Users
              <FaChevronDown className="text-xs" />
            </button>

            {showDropdown && (
              <div className="absolute top-14 left-0 w-48 bg-white rounded-xl shadow-lg overflow-hidden z-50">
                <Link
                  to="/users"
                  className="block px-4 py-2 text-sm hover:bg-cyan-100"
                  onClick={() => setShowDropdown(false)}
                >
                  All Users
                </Link>

                <Link
                  to="/active-users"
                  className="block px-4 py-2 text-sm hover:bg-cyan-100"
                  onClick={() => setShowDropdown(false)}
                >
                  Active Users
                </Link>

                <Link
                  to="/block-users"
                  className="block px-4 py-2 text-sm hover:bg-cyan-100"
                  onClick={() => setShowDropdown(false)}
                >
                  Block Users
                </Link>
              </div>
            )}
          </div>

          <Link
            to="/company"
            className={`flex items-center gap-2 px-5 py-3 rounded-xl transition ${
              active === "company"
                ? "bg-cyan-500 text-black"
                : "text-white hover:text-gray-100"
            }`}
          >
            <FaBuilding />
            Company
          </Link>

          <Link
            to="/vouchers"
            className={`flex items-center gap-2 px-5 py-3 rounded-xl transition ${
              active === "vouchers"
                ? "bg-cyan-500 text-black"
                : "text-white hover:text-gray-100"
            }`}
          >
            <FaTicketAlt />
            Vouchers
          </Link>

          {/* Settings */}
          <div className="relative">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl transition ${
                active === "packages" ||
                active === "revenue" ||
                active === "settings"
                  ? "bg-white text-black"
                  : "text-white hover:text-gray-100"
              }`}
            >
              <FaCog />
              Settings
              <FaChevronDown className="text-xs" />
            </button>

            {showSettings && (
             <div className="absolute top-14 right-0 w-44 bg-white rounded-xl shadow-xl overflow-hidden z-[999]">
                <Link
                  to="/packages"
                  className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-100"
                  onClick={() => setShowSettings(false)}
                >
                  <FaBoxOpen />
                  Packages
                </Link>

                <Link
                  to="/revenue"
                  className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-100"
                  onClick={() => setShowSettings(false)}
                >
                  <FaChartLine />
                  Revenue
                </Link>

                      <button
            onClick={() => {
              setShowSettings(false);
              setShowLogoutModal(true);
            }}
            className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-red-50 text-red-600"
          >
            <FaSignOutAlt />
            Logout
          </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
 
       {/* Mobile Menu */}
      {showMenu && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
            onClick={() => setShowMenu(false)}
          ></div>

          {/* Sidebar */}
          <div className="fixed top-0 left-0 h-full w-[85%] max-w-[360px] bg-white shadow-2xl z-50 lg:hidden overflow-y-auto transition-all duration-300">

            {/* Header */}
            <div className="flex justify-between items-center px-6 py-5 border-b">

              <h2 className="text-2xl font-bold text-gray-800">
                Seaside
              </h2>

              <button
                onClick={() => setShowMenu(false)}
                className="text-3xl text-gray-800"
              >
                <FaBars />
              </button>

            </div>

            {/* Menu Items */}
            <div className="flex flex-col p-6 space-y-3">

              <Link
                to="/dashboard"
                onClick={() => setShowMenu(false)}
                className="py-3 text-xl font-bold text-gray-800 hover:text-orange-500 transition"
              >
                Dashboard
              </Link>

              {/* Users */}
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex justify-between items-center py-3 text-xl font-bold text-gray-800 hover:text-orange-500 transition"
              >
                Users
                <FaChevronDown />
              </button>

              {showDropdown && (
                <div className="ml-6 flex flex-col gap-3 mb-2 text-base font-semibold text-gray-700">

                  <Link
                    to="/users"
                    onClick={() => setShowMenu(false)}
                  >
                    All Users
                  </Link>

                  <Link
                    to="/active-users"
                    onClick={() => setShowMenu(false)}
                  >
                    Active Users
                  </Link>

                  <Link
                    to="/block-users"
                    onClick={() => setShowMenu(false)}
                  >
                    Block Users
                  </Link>

                </div>
              )}

              <Link
                to="/company"
                onClick={() => setShowMenu(false)}
                className="py-3 text-xl font-bold text-gray-800 hover:text-orange-500 transition"
              >
                Company
              </Link>

              <Link
                to="/vouchers"
                onClick={() => setShowMenu(false)}
                className="py-3 text-xl font-bold text-gray-800 hover:text-orange-500 transition"
              >
                Vouchers
              </Link>

              {/* Settings */}
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="flex justify-between items-center py-3 text-xl font-bold text-gray-800 hover:text-orange-500 transition"
              >
                Settings
                <FaChevronDown />
              </button>

              {showSettings && (
                <div className="ml-6 flex flex-col gap-3 text-base font-semibold text-gray-700">

                  <Link
                    to="/packages"
                    onClick={() => setShowMenu(false)}
                  >
                    Packages
                  </Link>

                  <Link
                    to="/revenue"
                    onClick={() => setShowMenu(false)}
                  >
                    Revenue
                  </Link>

                        <button
          onClick={() => {
            setShowSettings(false);
            setShowLogoutModal(true);
          }}
          className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-red-50 text-red-600"
        >
          <FaSignOutAlt />
          Logout
        </button>

                </div>
              )}

            </div>
          </div>
         
        </>
      )}
       {showLogoutModal && (
  <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-[999]">

    <div className="bg-white rounded-2xl w-[420px] relative pt-16 pb-8 px-8 text-center">

      {/* Top Icon */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-red-500 rounded-full border-4 border-white flex items-center justify-center shadow-lg">
        <FaSignOutAlt className="text-white text-4xl" />
      </div>

      <h2 className="text-3xl font-semibold mt-2">
        Logout
      </h2>

      <p className="text-gray-500 mt-4 leading-7">
        If logged out, you will not be able to receive shift
        notifications to your phone.
        <br />
        Are you sure you want to continue logging out?
      </p>

      <hr className="my-6" />

      <div className="flex justify-center gap-5">

        <button
          onClick={() => setShowLogoutModal(false)}
          className="border border-gray-300 rounded-full px-10 py-3 hover:bg-gray-100"
        >
          Cancel
        </button>

        <button
          onClick={() => navigate("/")}
          className="bg-red-500 hover:bg-red-600 text-white rounded-full px-10 py-3"
        >
          Logout
        </button>

      </div>

    </div>

  </div>
)}
    </nav>
  );
};

export default Navbar;