





// import { useState } from "react";
// import { FaEllipsisV } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";

// const VoucherCard = ({ id, image, name, url }) => {
//     const [showMenu, setShowMenu] = useState(false);
//   const navigate = useNavigate();

//   return (
//    <div
//   onClick={() => navigate(`/voucher/${id}`)}
//   className="
//     bg-white
//     rounded-[22px]
//     overflow-hidden
//     shadow-md
//     w-full
//     max-w-sm
//     mx-auto
//     cursor-pointer
//   "
// >
//       {/* Image */}

//       <div className="p-0">
//         <div
//           className="
//             relative
//             h-48
//             sm:h-44
//             md:h-40
//             rounded-2xl
//             overflow-hidden
//           "
//         >
//           <img
//             src={image}
//             alt={name}
//             className="w-full h-full object-cover rounded-2xl"
//           />

//           {/* Discount Badge */}

//           <div
//             className="
//               absolute
//               bottom-3
//               right-3
//               bg-orange-400
//               text-black
//               px-3
//               py-1
//               rounded-full
//               font-semibold
//               text-xs
//               shadow
//             "
//           >
//             Up to 50% off
//           </div>

//           {/* Three Dots */}

//           <div className="absolute top-3 right-3">
//             <button
//   onClick={(e) => {
//     e.stopPropagation();
//     setShowMenu(!showMenu);
//   }}
//               className="
//                 w-8
//                 h-8
//                 bg-white
//                 rounded-full
//                 flex
//                 items-center
//                 justify-center
//                 shadow
//               "
//             >
//               <FaEllipsisV className="text-gray-600 text-sm" />
//             </button>

//             {showMenu && (
//               <div
//                 className="
//                   absolute
//                   right-0
//                   mt-2
//                   w-32
//                   bg-white
//                   rounded-xl
//                   shadow-lg
//                   overflow-hidden
//                   z-20
//                 "
//               >
//                <button
//   onClick={(e) => e.stopPropagation()}
//   className="w-full text-left px-4 py-2 hover:bg-gray-100"
// >
//                   Edit
//                 </button>

// <button
//   onClick={(e) => e.stopPropagation()}
//   className="w-full text-left px-4 py-2 text-red-500 hover:bg-red-50"
// >                  Delete
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Content */}

//       <div className="px-2 pb-2 pt-1">
//        <h2
//   className="
//     text-[16px]
//     font-semibold
//     text-black
//     mb-1
//     leading-5
//     whitespace-nowrap
//     overflow-hidden
//     text-ellipsis
//   "
// >
//   {name}
// </h2>

//         <p
//           className="
//             text-gray-500
//             text-sm
//             leading-6
//             mb-3
//           "
//         >
//           📍 2118 Thornridge Cir. Syracuse, Connecticut 35624
//         </p>

//         <p
//           className="
//             text-gray-400
//             text-sm
//             break-words
//           "
//         >
//           URL:
//           <span className="text-cyan-600 ml-2 font-medium break-all">
//             {url}
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default VoucherCard;







import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Simple 4-dot grid icon (replaces the old 3-dot FaEllipsisV)
const FourDotsIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="currentColor"
    className="text-black"
  >
    <circle cx="3.5" cy="3.5" r="1.6" />
    <circle cx="10.5" cy="3.5" r="1.6" />
    <circle cx="3.5" cy="10.5" r="1.6" />
    <circle cx="10.5" cy="10.5" r="1.6" />
  </svg>
);

const VoucherCard = ({ id, image, name, url, logo, plan = "Standard Plan" }) => {
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/voucher/${id}`)}
      className="
        bg-white
        rounded-[22px]
        overflow-hidden
        shadow-md
        w-full
        max-w-md
        mx-auto
        cursor-pointer
      "
    >
      {/* Image */}

      <div className="p-0">
        <div
          className="
            relative
            h-48
            sm:h-44
            md:h-40
            rounded-2xl
            overflow-hidden
          "
        >
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover rounded-2xl"
          />

          {/* Logo Badge (top-left) */}

          {logo && (
            <div
              className="
                absolute
                top-3
                left-3
                w-9
                h-9
                rounded-full
                overflow-hidden
                shadow
                bg-white
              "
            >
              <img
                src={logo}
                alt="logo"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Plan Badge (bottom-left) */}

          <div
            className="
              absolute
              bottom-3
              left-3
              bg-black/60
              text-white
              px-3
              py-1
              rounded-full
              font-semibold
              text-xs
              shadow
            "
          >
            {plan}
          </div>

          {/* Discount Badge (bottom-right) */}

          <div
            className="
              absolute
              bottom-3
              right-3
              bg-orange-400
              text-black
              px-3
              py-1
              rounded-full
              font-semibold
              text-xs
              shadow
            "
          >
            Up to 50% off
          </div>

          {/* Four Dots Menu */}

          <div className="absolute top-3 right-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu(!showMenu);
              }}
              className="
                w-8
                h-8
                bg-white
                rounded-full
                flex
                items-center
                justify-center
                shadow
              "
            >
              <FourDotsIcon />
            </button>

            {showMenu && (
              <div
                className="
                  absolute
                  right-0
                  mt-2
                  w-32
                  bg-white
                  rounded-xl
                  shadow-lg
                  overflow-hidden
                  z-20
                "
              >
                <button
                  onClick={(e) => e.stopPropagation()}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  Edit
                </button>

                <button
                  onClick={(e) => e.stopPropagation()}
                  className="w-full text-left px-4 py-2 text-red-500 hover:bg-red-50"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content */}

      <div className="px-2 pb-2 pt-1">
        <h2
          className="
            text-[16px]
            font-semibold
            text-black
            mb-1
            leading-5
            whitespace-nowrap
            overflow-hidden
            text-ellipsis
          "
        >
          {name}
        </h2>

        <p
          className="
            text-gray-500
            text-sm
            leading-6
            mb-3
          "
        >
          📍 2118 Thornridge Cir. Syracuse, Connecticut 35624
        </p>

        <p
          className="
            text-gray-400
            text-sm
            break-words
          "
        >
          URL:
          <span className="text-cyan-600 ml-2 font-medium break-all">
            {url}
          </span>
        </p>
      </div>
    </div>
  );
};

export default VoucherCard;