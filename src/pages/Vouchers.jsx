
// import { useState } from "react";
// import Navbar from "../components/Navbar";
// import VoucherCard from "../components/VoucherCard";
// import AddVoucherModal from "../components/AddVoucherModal";
// import FilterVoucherModal from "../components/FilterVoucherModal";
// import LeisureHomeCard from "../components/LeisureHomeCard";
// import AddLeisureHomeModal from "../components/AddLeisureHomeModal";
// import { useLocation } from "react-router-dom";

// import {
//   FaFilter,
//   FaPlus,
//   FaChevronDown,
// } from "react-icons/fa";

// import voucher1 from "../assets/vouchers/voucher1.jpg";
// import voucher2 from "../assets/vouchers/voucher2.jpg";
// import voucher3 from "../assets/vouchers/voucher3.jpg";
// import voucher4 from "../assets/vouchers/voucher4.jpg";
// import voucher5 from "../assets/vouchers/voucher5.jpg";

// import home1 from "../assets/leisure/home1.jpg";
// import home2 from "../assets/leisure/home2.jpg";
// import home3 from "../assets/leisure/home3.jpg";

// const vouchers = [
//   {
//     id: 1,
//     image: voucher1,
//     name: "The Walt Disney Company",
//     url: "http://www.waltdisney.com",
//   },
//   {
//     id: 2,
//     image: voucher2,
//     name: "The Walt Disney Company",
//     url: "http://www.waltdisney.com",
//   },
//   {
//     id: 3,
//     image: voucher3,
//     name: "The Walt Disney Company",
//     url: "http://www.waltdisney.com",
//   },
//   {
//     id: 4,
//     image: voucher4,
//     name: "The Walt Disney Company",
//     url: "http://www.waltdisney.com",
//   },
//   {
//     id: 5,
//     image: voucher5,
//     name: "The Walt Disney Company",
//     url: "http://www.waltdisney.com",
//   },
// ];

// const leisureHomes = [
//   {
//     id: 1,
//     image: home1,
//     name: "Willerby Acorn",
//     address: "4517 Washington Ave, Manchester, Kentucky 39495",
//     bedrooms: "2 Bedrooms",
//     price: "$12,000",
//   },
//   {
//     id: 2,
//     image: home2,
//     name: "Willerby Acorn",
//     address: "4517 Washington Ave, Manchester, Kentucky 39495",
//     bedrooms: "2 Bedrooms",
//     price: "$12,000",
//   },
//   {
//     id: 3,
//     image: home3,
//     name: "Willerby Acorn",
//     address: "4517 Washington Ave, Manchester, Kentucky 39495",
//     bedrooms: "2 Bedrooms",
//     price: "$12,000",
//   },
// ];


// const Vouchers = () => {
 
// const [search, setSearch] = useState("");
// const [tab, setTab] = useState("Approved");
// const [showFilter, setShowFilter] = useState(false);
// const [showAddModal, setShowAddModal] = useState(false);
// const [category, setCategory] = useState("Home");
// const [showCategory, setShowCategory] = useState(false);



//   const filteredVouchers = vouchers.filter((voucher) => {
//     return (
//       voucher.name.toLowerCase().includes(search.toLowerCase()) ||
//       voucher.url.toLowerCase().includes(search.toLowerCase())
//     );
//   });

//   return (
//     <div className="min-h-screen bg-cyan-300 p-3 sm:p-5 md:p-6">
//       <Navbar active="vouchers" />

//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-6 mb-6">
//         <h1 className="text-2xl sm:text-3xl font-semibold text-white underline underline-offset-8">
//           All Vouchers
//         </h1>

//         <button
//           onClick={() => setShowAddModal(true)}
//           className="flex items-center justify-center gap-2 bg-orange-400 text-white px-5 py-3 rounded-xl hover:bg-orange-500 w-full sm:w-auto"
//         >
//           <FaPlus />
//           {category === "Leisure Home"
//             ? "Add Leisure Home"
//             : "Add Voucher"}
//         </button>
//       </div>

//       <div className="bg-cyan-300 rounded-3xl shadow-lg p-3 sm:p-5 md:p-6">

//               {/* Tabs + Search */}

//         <div className="flex flex-col xl:flex-row justify-between gap-5 mb-8">
//           {/* Tabs */}

//           <div className="flex flex-col sm:flex-row gap-4">
//             <div className="flex bg-white border rounded-xl p-1 w-full sm:w-auto overflow-x-auto">
//               <button
//                 onClick={() => setTab("Approved")}
//                 className={`whitespace-nowrap px-4 sm:px-5 py-2 rounded-lg ${
//                   tab === "Approved" ? "bg-gray-300" : "bg-white"
//                 }`}
//               >
//                 Approved Vouchers
//               </button>

//               <button
//                 onClick={() => setTab("Disapproved")}
//                 className={`whitespace-nowrap px-4 sm:px-5 py-2 rounded-lg ${
//                   tab === "Disapproved" ? "bg-gray-300" : "bg-white"
//                 }`}
//               >
//                 Pending Vouchers
//               </button>
//             </div>

//             {/* Category Dropdown */}

//             <div className="relative w-full sm:w-48">
//               <button
//                 onClick={() => setShowCategory(!showCategory)}
//                 className="w-full bg-white border rounded-xl px-5 py-3 flex items-center justify-between"
//               >
//                 <span>{category}</span>

//                 <FaChevronDown
//                   className={`transition-transform ${
//                     showCategory ? "rotate-180" : ""
//                   }`}
//                 />
//               </button>

//               {showCategory && (
//                 <div className="absolute top-14 left-0 w-full bg-white rounded-xl shadow-lg z-50">
//                   {[
//                     "Home",
//                     "Days Out",
//                     "Attraction",
//                     "Dining",
//                     "Accommodation",
//                     "Shopping",
//                     "Holiday",
//                     "Leisure Home",
//                   ].map((item) => (
//                     <button
//                       key={item}
//                       onClick={() => {
//                         setCategory(item);
//                         setShowCategory(false);
//                       }}
//                       className="w-full text-left px-4 py-2 hover:bg-gray-100"
//                     >
//                       {item}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//                     {/* Search */}

//           <div className="relative w-full xl:w-80">
//             <input
//               type="text"
//               placeholder="Search..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="w-full bg-white border rounded-xl py-3 pl-4 pr-14 outline-none"
//             />

//             <button
//               onClick={() => setShowFilter(true)}
//               className="absolute right-1 top-1 bg-cyan-500 text-white p-3 rounded-lg"
//             >
//               <FaFilter />
//             </button>
//           </div>
//         </div>

//         {/* Cards */}

//         {category === "Leisure Home" ? (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
//             {leisureHomes
//               .filter(
//                 (home) =>
//                   home.name.toLowerCase().includes(search.toLowerCase()) ||
//                   home.address.toLowerCase().includes(search.toLowerCase())
//               )
//               .map((home) => (
//                 <LeisureHomeCard
//                   key={home.id}
//                   image={home.image}
//                   name={home.name}
//                   address={home.address}
//                   bedrooms={home.bedrooms}
//                   price={home.price}
//                 />
//               ))}
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
//             {filteredVouchers.map((voucher) => (
//               <VoucherCard
//   key={voucher.id}
//   id={voucher.id}
//   image={voucher.image}
//   name={voucher.name}
//   url={voucher.url}
//   status={tab}
// />
//             ))}
//           </div>
//         )}
//       </div>
//             {/* Filter Modal */}

//       <FilterVoucherModal
//         show={showFilter}
//         setShow={setShowFilter}
//         onApply={(data) => {
//           if (
//             data.status === "Approved" ||
//             data.status === "Disapproved"
//           ) {
//             setTab(data.status);
//           }
//         }}
//       />

//       {/* Add Voucher Modal */}

//       {category === "Leisure Home" ? (
//         <AddLeisureHomeModal
//           show={showAddModal}
//           setShow={setShowAddModal}
//         />
//       ) : (
//         <AddVoucherModal
//           show={showAddModal}
//           setShow={setShowAddModal}
//         />
//       )}
//     </div>
//   );
// };

// export default Vouchers;











import { useState } from "react";
import Navbar from "../components/Navbar";
import VoucherCard from "../components/VoucherCard";
import AddVoucherModal from "../components/AddVoucherModal";
import FilterVoucherModal from "../components/FilterVoucherModal";
import LeisureHomeCard from "../components/LeisureHomeCard";
import AddLeisureHomeModal from "../components/AddLeisureHomeModal";
import { useLocation } from "react-router-dom";

import {
  FaFilter,
  FaPlus,
  FaChevronDown,
} from "react-icons/fa";

import voucher1 from "../assets/vouchers/voucher1.jpg";
import voucher2 from "../assets/vouchers/voucher2.jpg";
import voucher3 from "../assets/vouchers/voucher3.jpg";
import voucher4 from "../assets/vouchers/voucher4.jpg";
import voucher5 from "../assets/vouchers/voucher5.jpg";

import home1 from "../assets/leisure/home1.jpg";
import home2 from "../assets/leisure/home2.jpg";
import home3 from "../assets/leisure/home3.jpg";

// Update this path/filename to match the logo image in your assets folder
import odeonLogo from "../assets/odeon-logo.png";

const vouchers = [
  {
    id: 1,
    image: voucher1,
    name: "The Walt Disney Company",
    url: "http://www.waltdisney.com",
    logo: odeonLogo,
    plan: "Basic Plan",
  },
  {
    id: 2,
    image: voucher2,
    name: "The Walt Disney Company",
    url: "http://www.waltdisney.com",
    logo: odeonLogo,
    plan: "Standard Plan",
  },
  {
    id: 3,
    image: voucher3,
    name: "The Walt Disney Company",
    url: "http://www.waltdisney.com",
    logo: odeonLogo,
    plan: "Premium Plan",
  },
  {
    id: 4,
    image: voucher4,
    name: "The Walt Disney Company",
    url: "http://www.waltdisney.com",
    logo: odeonLogo,
    plan: "Standard Plan",
  },
  {
    id: 5,
    image: voucher5,
    name: "The Walt Disney Company",
    url: "http://www.waltdisney.com",
    logo: odeonLogo,
    plan: "Premium Plan",
  },
];

const leisureHomes = [
  {
    id: 1,
    image: home1,
    name: "Willerby Acorn",
    address: "4517 Washington Ave, Manchester, Kentucky 39495",
    bedrooms: "2 Bedrooms",
    price: "$12,000",
  },
  {
    id: 2,
    image: home2,
    name: "Willerby Acorn",
    address: "4517 Washington Ave, Manchester, Kentucky 39495",
    bedrooms: "2 Bedrooms",
    price: "$12,000",
  },
  {
    id: 3,
    image: home3,
    name: "Willerby Acorn",
    address: "4517 Washington Ave, Manchester, Kentucky 39495",
    bedrooms: "2 Bedrooms",
    price: "$12,000",
  },
];


const Vouchers = () => {
 
const [search, setSearch] = useState("");
const [tab, setTab] = useState("Approved");
const [showFilter, setShowFilter] = useState(false);
const [showAddModal, setShowAddModal] = useState(false);
const [category, setCategory] = useState("Home");
const [showCategory, setShowCategory] = useState(false);



  const filteredVouchers = vouchers.filter((voucher) => {
    return (
      voucher.name.toLowerCase().includes(search.toLowerCase()) ||
      voucher.url.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="min-h-screen bg-cyan-300 p-3 sm:p-5 md:p-6">
      <Navbar active="vouchers" />

      {category !== "Leisure Home" && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-6 mb-6">
          <h1 className="text-2xl sm:text-3xl font-semibold text-white underline underline-offset-8">
            All Vouchers
          </h1>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center justify-center gap-2 bg-orange-400 text-white px-5 py-3 rounded-xl hover:bg-orange-500 w-full sm:w-auto"
          >
            <FaPlus />
            Add Voucher
          </button>
        </div>
      )}

      <div className="bg-cyan-300 rounded-3xl shadow-lg p-3 sm:p-5 md:p-6">

              {/* Tabs + Search */}

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-8 mt-6">
          {/* Tabs */}

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            {category === "Leisure Home" && (
              <h1 className="text-2xl sm:text-3xl font-semibold text-white underline underline-offset-8 whitespace-nowrap">
                Leisure Home
              </h1>
            )}

            {category !== "Leisure Home" && (
              <div className="flex bg-white border rounded-xl p-1 w-full sm:w-auto overflow-x-auto">
                <button
                  onClick={() => setTab("Approved")}
                  className={`whitespace-nowrap px-4 sm:px-5 py-2 rounded-lg ${
                    tab === "Approved" ? "bg-gray-300" : "bg-white"
                  }`}
                >
                  Approved Vouchers
                </button>

                <button
                  onClick={() => setTab("Disapproved")}
                  className={`whitespace-nowrap px-4 sm:px-5 py-2 rounded-lg ${
                    tab === "Disapproved" ? "bg-gray-300" : "bg-white"
                  }`}
                >
                  Pending Vouchers
                </button>
              </div>
            )}

          </div>
                    {/* Search */}

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full md:w-auto">
            {/* Category Dropdown */}

            <div className="relative w-full sm:w-48">
              <button
                onClick={() => setShowCategory(!showCategory)}
                className="w-full bg-white border rounded-xl px-5 py-3 flex items-center justify-between"
              >
                <span>{category}</span>

                <FaChevronDown
                  className={`transition-transform ${
                    showCategory ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showCategory && (
                <div className="absolute top-14 left-0 w-full bg-white rounded-xl shadow-lg z-50">
                  {[
                    "Home",
                    "Days Out",
                    "Attraction",
                    "Dining",
                    "Accommodation",
                    "Shopping",
                    "Holiday",
                    "Leisure Home",
                  ].map((item) => (
                    <button
                      key={item}
                      onClick={() => {
                        setCategory(item);
                        setShowCategory(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative w-full md:w-80">
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white border rounded-xl py-3 pl-4 pr-14 outline-none"
              />

              <button
                onClick={() => setShowFilter(true)}
                className="absolute right-1 top-1 bg-cyan-500 text-white p-3 rounded-lg"
              >
                <FaFilter />
              </button>
            </div>

            {category === "Leisure Home" && (
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center justify-center gap-2 bg-orange-400 text-white px-5 py-3 rounded-xl hover:bg-orange-500 whitespace-nowrap w-full sm:w-auto"
              >
                <FaPlus />
                Leisure Home
              </button>
            )}
          </div>
        </div>

        {/* Cards */}

        {category === "Leisure Home" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {leisureHomes
              .filter(
                (home) =>
                  home.name.toLowerCase().includes(search.toLowerCase()) ||
                  home.address.toLowerCase().includes(search.toLowerCase())
              )
              .map((home) => (
                <LeisureHomeCard
                  key={home.id}
                  image={home.image}
                  name={home.name}
                  address={home.address}
                  bedrooms={home.bedrooms}
                  price={home.price}
                />
              ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {filteredVouchers.map((voucher) => (
              <VoucherCard
  key={voucher.id}
  id={voucher.id}
  image={voucher.image}
  name={voucher.name}
  url={voucher.url}
  status={tab}
  logo={voucher.logo}
  plan={voucher.plan}
/>
            ))}
          </div>
        )}
      </div>
            {/* Filter Modal */}

      <FilterVoucherModal
        show={showFilter}
        setShow={setShowFilter}
        onApply={(data) => {
          if (
            data.status === "Approved" ||
            data.status === "Disapproved"
          ) {
            setTab(data.status);
          }
        }}
      />

      {/* Add Voucher Modal */}

      {category === "Leisure Home" ? (
        <AddLeisureHomeModal
          show={showAddModal}
          setShow={setShowAddModal}
        />
      ) : (
        <AddVoucherModal
          show={showAddModal}
          setShow={setShowAddModal}
        />
      )}
    </div>
  );
};

export default Vouchers;