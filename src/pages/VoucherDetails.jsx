// import Navbar from "../components/Navbar";
// import { useParams, useNavigate } from "react-router-dom";

// import voucher6 from "../assets/vouchers/voucher6.jpg";
// import logo from "../assets/logo2.png";

// const vouchers = [
//   {
//     id: 1,
//     image: voucher6,
//     company: "Cineplex Cenima",
//     title: "Tides of Joy: A Beach Day Escape",
//     description:
//       "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
//     url: "http://www.zoomit.com",
//     rating: "4.5",
//     date: "08/20/2024",
//     location: "6391 Elgin St. Celina, Delaware 10299",
//   },
//   {
//     id: 2,
//     image: voucher6,
//     company: "Cineplex Cenima",
//     title: "Tides of Joy: A Beach Day Escape",
//     description:
//       "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
//     url: "http://www.zoomit.com",
//     rating: "4.5",
//     date: "08/20/2024",
//     location: "6391 Elgin St. Celina, Delaware 10299",
//   },
//   {
//     id: 3,
//     image: voucher6,
//     company: "Cineplex Cenima",
//     title: "Tides of Joy: A Beach Day Escape",
//     description:
//       "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
//     url: "http://www.zoomit.com",
//     rating: "4.5",
//     date: "08/20/2024",
//     location: "6391 Elgin St. Celina, Delaware 10299",
//   },
//   {
//     id: 4,
//     image: voucher6,
//     company: "Cineplex Cenima",
//     title: "Tides of Joy: A Beach Day Escape",
//     description:
//       "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
//     url: "http://www.zoomit.com",
//     rating: "4.5",
//     date: "08/20/2024",
//     location: "6391 Elgin St. Celina, Delaware 10299",
//   },
//   {
//     id: 5,
//     image: voucher6,
//     company: "Cineplex Cenima",
//     title: "Tides of Joy: A Beach Day Escape",
//     description:
//       "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
//     url: "http://www.zoomit.com",
//     rating: "4.5",
//     date: "08/20/2024",
//     location: "6391 Elgin St. Celina, Delaware 10299",
//   },
// ];

// const VoucherDetails = () => {
//   const { id } = useParams();
// const navigate = useNavigate();

//   const voucher = vouchers.find((v) => v.id === Number(id));

//   if (!voucher) {
//     return <h2 className="text-center mt-10">Voucher not found</h2>;
//   }

//   return (
//     <div className="min-h-screen bg-cyan-300 p-3 sm:p-5 md:p-6">
//       <Navbar active="vouchers" />

//      <div className="flex items-center gap-4 mt-6 mb-5">
//   <button
//     onClick={() => navigate("/vouchers")}
//     className="bg-white text-cyan-600 px-4 py-2 rounded-full shadow hover:bg-gray-100"
//   >
//     ← Back
//   </button>

//   <h1 className="text-3xl text-white underline underline-offset-8">
//     Voucher Detail
//   </h1>
// </div>

//       <div className="bg-white rounded-3xl p-5 shadow-lg">
//         <div className="flex items-start justify-between flex-wrap gap-4">
//           <div className="flex items-center gap-4">
//             <img
//               src={logo}
//               alt=""
//               className="w-16 h-16 rounded-full object-cover"
//             />

//             <div>
//               <h2 className="text-2xl font-semibold">
//                 {voucher.company}
//               </h2>

//               <p className="text-gray-400 text-sm mt-1">
//                 {voucher.date} &nbsp; ● &nbsp; {voucher.location}
//               </p>
//             </div>
//           </div>

//           <div className="bg-yellow-100 px-4 py-2 rounded-full font-medium">
//             ⭐ {voucher.rating}
//           </div>
//         </div>
//                 <div className="relative mt-6">
//           <img
//             src={voucher.image}
//             alt={voucher.title}
//             className="w-full h-[500px] object-cover rounded-3xl"
//           />

//           {/* Basic Plan */}

//           <div className="absolute top-5 right-5 bg-black/70 text-white px-6 py-3 rounded-full font-medium">
//             Basic Plan
//           </div>

//           {/* Discount Tickets */}

//           <div className="absolute bottom-5 right-5 bg-yellow-400 text-black px-6 py-3 rounded-2xl text-center font-semibold leading-5 shadow-lg">
//             Discounted
//             <br />
//             Tickets
//           </div>

//           {/* Slider Dots */}

//           <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
//             <span className="w-2.5 h-2.5 rounded-full bg-cyan-500"></span>
//             <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
//           </div>
//         </div>
//                 <div className="mt-6">
//           <h2 className="text-3xl font-semibold text-gray-900">
//             {voucher.title}
//           </h2>

//           <p className="text-gray-400 mt-4 leading-7">
//             {voucher.description}
//           </p>

//           <div className="flex items-center gap-2 mt-5">
//             <span className="text-gray-500 font-medium">URL:</span>

//             <a
//               href={voucher.url}
//               target="_blank"
//               rel="noreferrer"
//               className="text-sky-600 font-semibold hover:underline"
//             >
//               {voucher.url}
//             </a>
//           </div>

//           <div className="flex flex-col sm:flex-row justify-center items-center gap-5 mt-12 mb-4">
//             <button
//               className="w-40 py-3 rounded-full border border-green-500 text-green-600 text-lg font-medium hover:bg-green-500 hover:text-white transition"
//             >
//               Approve
//             </button>

//             <button
//               className="w-40 py-3 rounded-full border border-red-500 text-red-500 text-lg font-medium hover:bg-red-500 hover:text-white transition"
//             >
//               Reject
//             </button>
//           </div>
//         </div>
//               </div>
//     </div>
//   );
// };

// export default VoucherDetails;








import Navbar from "../components/Navbar";
import { useParams, useNavigate } from "react-router-dom";

import voucher6 from "../assets/vouchers/voucher6.jpg";
import logo from "../assets/logo2.png";

const vouchers = [
  {
    id: 1,
    image: voucher6,
    company: "Cineplex Cenima",
    title: "Tides of Joy: A Beach Day Escape",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
    url: "http://www.zoomit.com",
    rating: "4.5",
    date: "08/20/2024",
    location: "6391 Elgin St. Celina, Delaware 10299",
  },
  {
    id: 2,
    image: voucher6,
    company: "Cineplex Cenima",
    title: "Tides of Joy: A Beach Day Escape",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
    url: "http://www.zoomit.com",
    rating: "4.5",
    date: "08/20/2024",
    location: "6391 Elgin St. Celina, Delaware 10299",
  },
  {
    id: 3,
    image: voucher6,
    company: "Cineplex Cenima",
    title: "Tides of Joy: A Beach Day Escape",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
    url: "http://www.zoomit.com",
    rating: "4.5",
    date: "08/20/2024",
    location: "6391 Elgin St. Celina, Delaware 10299",
  },
  {
    id: 4,
    image: voucher6,
    company: "Cineplex Cenima",
    title: "Tides of Joy: A Beach Day Escape",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
    url: "http://www.zoomit.com",
    rating: "4.5",
    date: "08/20/2024",
    location: "6391 Elgin St. Celina, Delaware 10299",
  },
  {
    id: 5,
    image: voucher6,
    company: "Cineplex Cenima",
    title: "Tides of Joy: A Beach Day Escape",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
    url: "http://www.zoomit.com",
    rating: "4.5",
    date: "08/20/2024",
    location: "6391 Elgin St. Celina, Delaware 10299",
  },
];


const VoucherDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const voucher = vouchers.find((v) => v.id === Number(id));

  if (!voucher) {
    return <h2 className="text-center mt-10">Voucher not found</h2>;
  }

  return (
    <div className="min-h-screen bg-cyan-300 p-3 sm:p-5 md:p-6">
      <Navbar active="vouchers" />

      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-6 mb-5">
        <button
          onClick={() => navigate("/vouchers")}
          className="bg-white text-cyan-600 px-4 py-2 rounded-full shadow hover:bg-gray-100 w-fit"
        >
          ← Back
        </button>

        <h1 className="text-2xl sm:text-3xl text-white underline underline-offset-8">
          Voucher Detail
        </h1>
      </div>

      <div className="bg-white rounded-3xl p-4 sm:p-5 md:p-6 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="flex items-start sm:items-center gap-4">
            <img
              src={logo}
              alt=""
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover shrink-0"
            />

            <div>
              <h2 className="text-xl sm:text-2xl font-semibold">
                {voucher.company}
              </h2>

              <p className="text-gray-400 text-xs sm:text-sm mt-1 leading-6">
                {voucher.date} &nbsp; ● &nbsp; {voucher.location}
              </p>
            </div>
          </div>

          <div className="bg-yellow-100 px-4 py-2 rounded-full font-medium self-start lg:self-auto">
            ⭐ {voucher.rating}
          </div>
        </div>

        <div className="relative mt-6">
          <img
            src={voucher.image}
            alt={voucher.title}
            className="w-full h-60 sm:h-80 md:h-[420px] lg:h-[500px] object-cover rounded-3xl"
          />

          <div className="absolute top-3 right-3 sm:top-5 sm:right-5 bg-black/70 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm sm:text-base font-medium">
            Basic Plan
          </div>

          <div className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 bg-yellow-400 text-black px-4 sm:px-6 py-2 sm:py-3 rounded-2xl text-center text-sm sm:text-base font-semibold leading-5 shadow-lg">
            Discounted
            <br />
            Tickets
          </div>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-500"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
          </div>
        </div>
                <div className="mt-6">
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900">
            {voucher.title}
          </h2>

          <p className="text-gray-400 mt-4 leading-7 text-sm sm:text-base">
            {voucher.description}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 mt-5 break-all">
            <span className="text-gray-500 font-medium">URL:</span>

            <a
              href={voucher.url}
              target="_blank"
              rel="noreferrer"
              className="text-sky-600 font-semibold hover:underline break-all"
            >
              {voucher.url}
            </a>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-5 mt-10 sm:mt-12 mb-4">
            <button
              className="w-full sm:w-40 py-3 rounded-full border border-green-500 text-green-600 text-lg font-medium hover:bg-green-500 hover:text-white transition"
            >
              Approve
            </button>

            <button
              className="w-full sm:w-40 py-3 rounded-full border border-red-500 text-red-500 text-lg font-medium hover:bg-red-500 hover:text-white transition"
            >
              Reject
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoucherDetails;