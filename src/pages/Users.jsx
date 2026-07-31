// import { useState } from "react";
// import Navbar from "../components/Navbar";
// import { FaSearch } from "react-icons/fa";

// import equinox from "../assets/users/equinox.png";
// import ventana from "../assets/users/ventana.png";
// import zakkanoya from "../assets/users/zakkanoya.png";
// import ikea from "../assets/users/ikea.png";

// const users = [
//   {
//     image: equinox,
//     company: "Equinox",
//     email: "guyhawkins2@gmail.com",
//     contact: "Esther Howard",
//     phone: "(219) 555-0114",
//     status: "Active",
//   },
//   {
//     image: ventana,
//     company: "Ventana Culinaria",
//     email: "ventana@gmail.com",
//     contact: "Cameron Williamson",
//     phone: "(303) 555-0105",
//     status: "Block",
//   },
//   {
//     image: zakkanoya,
//     company: "Zakkanoya",
//     email: "zakkanoya@gmail.com",
//     contact: "Jenny Wilson",
//     phone: "(225) 555-0118",
//     status: "Active",
//   },
//   {
//     image: ikea,
//     company: "IKEA",
//     email: "ikea@gmail.com",
//     contact: "Floyd Miles",
//     phone: "(270) 555-0117",
//     status: "Block",
//   },
// ];

// const Users = () => {
//   const [search, setSearch] = useState("");

//   const filteredUsers = users.filter(
//     (user) =>
//       user.company.toLowerCase().includes(search.toLowerCase()) ||
//       user.contact.toLowerCase().includes(search.toLowerCase()) ||
//       user.email.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="min-h-screen bg-cyan-300 p-3 sm:p-5 lg:p-6">

//       <Navbar active="users" />

//       <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mt-5 mb-5">

//         <h1 className="text-2xl sm:text-3xl font-semibold text-white underline underline-offset-4">
//           All Users
//         </h1>

//         <div className="relative w-full sm:w-80">

//           <input
//             type="text"
//             placeholder="Search..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="w-full bg-white rounded-xl py-3 pl-4 pr-12 text-black placeholder-gray-500 outline-none border border-gray-200 shadow-sm"
//           />

//           <button className="absolute right-1 top-1 bg-cyan-500 hover:bg-cyan-600 text-white p-3 rounded-lg">
//             <FaSearch />
//           </button>

//         </div>

//       </div>


//       {/* Responsive Table */}
//       <div className="bg-white rounded-3xl shadow-lg p-4 sm:p-6 overflow-x-auto">

//         <table className="w-full min-w-[900px]">

//           <thead>

//             <tr className="border-b text-gray-700">

//               <th className="text-left py-4 pr-6 text-base lg:text-lg font-semibold whitespace-nowrap">
//                 Business Name
//               </th>

//               <th className="text-left py-4 pr-6 text-base lg:text-lg font-semibold whitespace-nowrap">
//                 Contact Name
//               </th>

//               <th className="text-left py-4 pr-6 text-base lg:text-lg font-semibold whitespace-nowrap">
//                 Phone Number
//               </th>

//               <th className="text-center py-4 text-base lg:text-lg font-semibold whitespace-nowrap">
//                 Status
//               </th>

//             </tr>

//           </thead>


//           <tbody>

//             {filteredUsers.map((user, index) => (

//               <tr
//                 key={index}
//                 className="border-b hover:bg-gray-50 transition"
//               >

//                 <td className="py-5 pr-6 whitespace-nowrap">

//                   <div className="flex items-center gap-4">

//                     <img
//                       src={user.image}
//                       alt={user.company}
//                       className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover flex-shrink-0"
//                     />

//                     <div>

//                       <h2 className="font-semibold text-base sm:text-lg">
//                         {user.company}
//                       </h2>

//                       <p className="text-sm text-gray-500">
//                         {user.email}
//                       </p>

//                     </div>

//                   </div>

//                 </td>


//                 <td className="pr-6 text-gray-700 whitespace-nowrap">
//                   {user.contact}
//                 </td>


//                 <td className="pr-6 text-gray-700 whitespace-nowrap">
//                   {user.phone}
//                 </td>


//                 <td className="text-center whitespace-nowrap">

//                   {user.status === "Active" ? (

//                     <span className="inline-block px-4 py-2 rounded-full border border-green-500 text-green-600 bg-green-50 text-sm font-medium">
//                       Active
//                     </span>

//                   ) : (

//                     <span className="inline-block px-4 py-2 rounded-full border border-red-500 text-red-500 bg-red-50 text-sm font-medium">
//                       Block
//                     </span>

//                   )}

//                 </td>

//               </tr>

//             ))}

//           </tbody>

//         </table>

//       </div>

//     </div>
//   );
// };

// export default Users;





import { useState } from "react";
import Navbar from "../components/Navbar";
import { FaSearch } from "react-icons/fa";

import equinox from "../assets/users/equinox.png";
import ventana from "../assets/users/ventana.png";
import zakkanoya from "../assets/users/zakkanoya.png";
import ikea from "../assets/users/ikea.png";

const users = [
  {
    image: equinox,
    company: "Equinox",
    email: "guyhawkins2@gmail.com",
    contact: "Esther Howard",
    phone: "(219) 555-0114",
    status: "Active",
  },
  {
    image: ventana,
    company: "Ventana Culinaria",
    email: "ventana@gmail.com",
    contact: "Cameron Williamson",
    phone: "(303) 555-0105",
    status: "Block",
  },
  {
    image: zakkanoya,
    company: "Zakkanoya",
    email: "zakkanoya@gmail.com",
    contact: "Jenny Wilson",
    phone: "(225) 555-0118",
    status: "Active",
  },
  {
    image: ikea,
    company: "IKEA",
    email: "ikea@gmail.com",
    contact: "Floyd Miles",
    phone: "(270) 555-0117",
    status: "Block",
  },
];

const Users = () => {
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter(
    (user) =>
      user.company.toLowerCase().includes(search.toLowerCase()) ||
      user.contact.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-cyan-300 p-3 sm:p-5 lg:p-6">

      <Navbar active="users" />

      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mt-5 mb-5">

        <h1 className="text-2xl sm:text-3xl font-semibold text-white underline underline-offset-4">
          All Users
        </h1>

        <div className="relative w-full sm:w-80">

          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white rounded-xl py-3 pl-4 pr-12 text-black placeholder-gray-500 outline-none border border-gray-200 shadow-sm"
          />

          <button className="absolute right-1 top-1 bg-cyan-500 hover:bg-cyan-600 text-white p-3 rounded-lg">
            <FaSearch />
          </button>

        </div>

      </div>


      {/* Responsive Table */}
      <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

        <div className="overflow-x-auto pb-4 sm:pb-6">

        <table className="w-full min-w-[900px]">

          <thead>

            <tr className="bg-gray-50 text-gray-800">

              <th className="text-left py-7 pr-6 pl-6 sm:pl-8 text-base lg:text-lg font-bold whitespace-nowrap">
                Business Name
              </th>

              <th className="text-left py-7 pr-6 text-base lg:text-lg font-bold whitespace-nowrap">
                Contact Name
              </th>

              <th className="text-left py-7 pr-6 text-base lg:text-lg font-bold whitespace-nowrap">
                Phone Number
              </th>

              <th className="text-center py-7 pr-6 sm:pr-8 text-base lg:text-lg font-bold whitespace-nowrap">
                Status
              </th>

            </tr>

          </thead>


          <tbody>

            {filteredUsers.map((user, index) => (

              <tr
                key={index}
                className="border-b hover:bg-gray-50 transition"
              >

                <td className="py-5 pr-6 pl-6 sm:pl-8 whitespace-nowrap">

                  <div className="flex items-center gap-4">

                    <img
                      src={user.image}
                      alt={user.company}
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover flex-shrink-0"
                    />

                    <div>

                      <h2 className="font-semibold text-base sm:text-lg">
                        {user.company}
                      </h2>

                      <p className="text-sm text-gray-500">
                        {user.email}
                      </p>

                    </div>

                  </div>

                </td>


                <td className="pr-6 text-gray-700 whitespace-nowrap">
                  {user.contact}
                </td>


                <td className="pr-6 text-gray-700 whitespace-nowrap">
                  {user.phone}
                </td>


                <td className="text-center pr-6 sm:pr-8 whitespace-nowrap">

                  {user.status === "Active" ? (

                    <span className="inline-block px-4 py-2 rounded-full border border-green-500 text-green-600 bg-green-50 text-sm font-medium">
                      Active
                    </span>

                  ) : (

                    <span className="inline-block px-4 py-2 rounded-full border border-red-500 text-red-500 bg-red-50 text-sm font-medium">
                      Block
                    </span>

                  )}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

        </div>

      </div>

    </div>
  );
};

export default Users;