
// import { useState } from "react";
// import { FaEllipsisV, FaPen, FaTrash, FaPlusCircle } from "react-icons/fa";

// const PackageCard = ({
//   title,
//   price,
//   features,
//   onEdit,
// }) => {
//   const [showMenu, setShowMenu] = useState(false);

//   return (
//     <div className="relative bg-white rounded-2xl shadow-md w-72 h-52 pt-12 pb-6 px-6">

//       {/* Orange Header */}

// <div className="absolute -top-13 left-1/2 -translate-x-1/2 w-56 bg-orange-400 text-white rounded-xl py-1.5 text-center shadow-md">

//         <h3 className="text-base font-semibold">
//   {title}
// </h3>

// <p className="text-2xl font-bold leading-none">
//   {price}
// </p>

// <p className="text-xs">
//   Per Month
// </p>

// <p className="text-[9px] leading-none mt-1">
//   (Based on 12m contract)
// </p>

//       </div>

//       {/* Three Dots */}
//       <div className="absolute top-2 right-1">

//         <button
//           onClick={() => setShowMenu(!showMenu)}
//           className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center"
//         >
//           <FaEllipsisV className="text-gray-600 text-sm" />
//         </button>

//       {showMenu && (
//   <div className="absolute right-0 mt-2 bg-white rounded-xl shadow-lg w-32 overflow-hidden z-50">

//     <button
//       onClick={() => {
//         onEdit();
//         setShowMenu(false);
//       }}
//       className="flex items-center gap-2 w-full px-4 py-2 hover:bg-gray-100 text-sm"
//     >
//       <FaPen />
//       Edit
//     </button>

//     <button
//       className="flex items-center gap-2 w-full px-4 py-2 hover:bg-red-50 text-red-500 text-sm"
//     >
//       <FaTrash />
//       Delete
//     </button>

//   </div>
// )}
//       </div>

//       {/* Features */}
//       <ul className="mt-3 space-y-2 text-gray-600 text-sm">

//         {features.map((item, index) => (
//           <li key={index} className="flex items-center gap-2">
//             <span className="text-black">•</span>
//             {item}
//           </li>
//         ))}

//       </ul>

//     </div>
//   );
// };

// export default PackageCard;





import { useState } from "react";
import {
  FaPen,
  FaTrash,
} from "react-icons/fa";
import { BsGrid3X2GapFill } from "react-icons/bs";
const PackageCard = ({
  title,
  price,
  features,
  onEdit,
}) => {

  const [showMenu, setShowMenu] = useState(false);

  return (

    <div
      className="
        relative
        bg-white
        rounded-2xl
        shadow-md
        w-full
        max-w-[320px]
        min-h-[250px]
        pt-12
        pb-6
        px-6
      "
    >

      {/* Orange Header */}

     <div
  className="
    absolute
    -top-12
    left-1/2
    -translate-x-1/2
    w-[75%]
    bg-orange-400
    text-white
    rounded-xl
    py-1.5
    text-center
    shadow-md
  "
>
        <h3 className="text-base font-semibold">
          {title}
        </h3>

        <p className="text-2xl font-bold leading-none">
          {price}
        </p>

        <p className="text-xs">
          Per Month
        </p>

        <p className="text-[9px] mt-1">
          (Based on 12m contract)
        </p>

      </div>

      {/* Menu */}

      <div className="absolute top-2 right-2">

        <button
          onClick={() => setShowMenu(!showMenu)}
          className="
            w-8
            h-8
            rounded-full
            bg-gray-100
            flex
            items-center
            justify-center
          "
        >
<div className="grid grid-cols-2 gap-[2px]">
  <span className="w-1 h-1 rounded-full bg-gray-600"></span>
  <span className="w-1 h-1 rounded-full bg-gray-600"></span>
  <span className="w-1 h-1 rounded-full bg-gray-600"></span>
  <span className="w-1 h-1 rounded-full bg-gray-600"></span>
</div>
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
              z-50
            "
          >

            <button
              onClick={() => {
                onEdit();
                setShowMenu(false);
              }}
              className="
                flex
                items-center
                gap-2
                w-full
                px-4
                py-2
                hover:bg-gray-100
                text-sm
              "
            >

              <FaPen />

              Edit

            </button>

            <button
              className="
                flex
                items-center
                gap-2
                w-full
                px-4
                py-2
                hover:bg-red-50
                text-red-500
                text-sm
              "
            >

              <FaTrash />

              Delete

            </button>

          </div>

        )}

      </div>

      {/* Features */}

      <ul
        className="
          mt-4
          space-y-3
          text-gray-600
          text-sm
        "
      >

        {features.map((item, index) => (

          <li
            key={index}
            className="flex gap-2"
          >

            <span className="text-black">
              •
            </span>

            <span>{item}</span>

          </li>

        ))}

      </ul>

    </div>

  );
};

export default PackageCard;