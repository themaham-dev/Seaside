// import { FaTimes, FaPlusCircle } from "react-icons/fa";

// const EditPackageModal = ({ show, setShow }) => {
//   if (!show) return null;

//   return (
//     <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-40 ">

// <div className="bg-white w-[580px] rounded-2xl px-5 py-3 relative">
//         <button
//           onClick={() => setShow(false)}
//           className="absolute right-6 top-6 text-gray-500"
//         >
//           <FaTimes size={20} />
//         </button>

//         <h1 className="text-4xl font-bold text-center mb-8">
//           Edit Packages
//         </h1>

//         <div className="space-y-1">

//           <div>
//             <label className="font-semibold">Package Name</label>

//             <input
//               className="w-full border rounded-xl p-4  py-2 mt-1 outline-none"
//               placeholder="Enter Name"
//             />
//           </div>

//           <div>
//             <label className="font-semibold">Package Price</label>

//             <input
//               className="w-full border rounded-xl py-2 mt-1  p-4 outline-none"
//               placeholder="Enter Price"
//             />
//           </div>

//           <div>
//             <label className="font-semibold">Second Line</label>

//             <input
//               className="w-full border rounded-xl p-4 py-2 mt-1  outline-none"
//               placeholder="Enter Second Line"
//             />
//           </div>

//           <div>

//             <div className="flex justify-between items-center mb-2">

//               <label className="font-semibold">
//                 Description
//               </label>

//               <button className="bg-orange-400 text-white px-3 py-1 rounded-lg flex items-center gap-1 text-sm">
//                 <FaPlusCircle />
//                 Add
//               </button>

//             </div>

//             <input
//               className="w-full border rounded-xl p-4 py-2 mt-3  outline-none"
//               placeholder="Enter Description..."
//             />

//             <input
//               className="w-full border rounded-xl p-4 py-2 mt-3 outline-none"
//               placeholder="Enter Description..."
//             />

//             <input
//               className="w-full border rounded-xl p-4 py-2 mt-3 outline-none"
//               placeholder="Enter Description..."
//             />

//           </div>

//         </div>

//         <div className="flex justify-center gap-6 mt-8">

//           <button
//             onClick={() => setShow(false)}
//             className="px-12 py-3 rounded-full border"
//           >
//             Cancel
//           </button>

//           <button className="px-12 py-3 rounded-full bg-orange-300">
//             Add Package
//           </button>

//         </div>

//       </div>

//     </div>
//   );
// };

// export default EditPackageModal;







import { FaTimes, FaPlusCircle } from "react-icons/fa";

const EditPackageModal = ({ show, setShow }) => {
  if (!show) return null;

  return (
   <div
  className="
    fixed
    inset-0
    bg-black/40
    flex
    justify-center
    items-center
    z-[9999]
    p-3
  "
>
     <div
  className="
    bg-white
    w-full
    max-w-[580px]
    max-h-[95vh]
    overflow-y-auto
    rounded-2xl
    p-5
    md:p-6
    relative
    z-[10000]
  "
>
        {/* Close Button */}

        <button
          onClick={() => setShow(false)}
          className="
            absolute
            top-5
            right-5
            text-gray-500
            hover:text-black
          "
        >
          <FaTimes size={20} />
        </button>

        {/* Heading */}

        <h1
          className="
            text-2xl
            md:text-4xl
            font-bold
            text-center
            mb-8
          "
        >
          Edit Packages
        </h1>

        {/* Form */}

        <div className="space-y-5">

          <div>
            <label className="font-semibold block mb-2">
              Package Name
            </label>

            <input
              className="
                w-full
                border
                rounded-xl
                p-4
                outline-none
              "
              placeholder="Enter Name"
            />
          </div>

          <div>
            <label className="font-semibold block mb-2">
              Package Price
            </label>

            <input
              className="
                w-full
                border
                rounded-xl
                p-4
                outline-none
              "
              placeholder="Enter Price"
            />
          </div>

          <div>
            <label className="font-semibold block mb-2">
              Second Line
            </label>

            <input
              className="
                w-full
                border
                rounded-xl
                p-4
                outline-none
              "
              placeholder="Enter Second Line"
            />
          </div>

          {/* Description */}

          <div>

            <div
              className="
                flex
                flex-col
                sm:flex-row
                sm:justify-between
                sm:items-center
                gap-3
                mb-3
              "
            >
              <label className="font-semibold">
                Description
              </label>

              <button
                className="
                  bg-orange-400
                  text-white
                  px-4
                  py-2
                  rounded-lg
                  flex
                  items-center
                  justify-center
                  gap-2
                  text-sm
                  w-full
                  sm:w-auto
                "
              >
                <FaPlusCircle />
                Add
              </button>
            </div>

            <input
              className="
                w-full
                border
                rounded-xl
                p-4
                outline-none
              "
              placeholder="Enter Description..."
            />

            <input
              className="
                w-full
                border
                rounded-xl
                p-4
                mt-3
                outline-none
              "
              placeholder="Enter Description..."
            />

            <input
              className="
                w-full
                border
                rounded-xl
                p-4
                mt-3
                outline-none
              "
              placeholder="Enter Description..."
            />

          </div>

        </div>

        {/* Buttons */}

        <div
          className="
            flex
            flex-col-reverse
            sm:flex-row
            justify-center
            gap-4
            mt-8
          "
        >
          <button
            onClick={() => setShow(false)}
            className="
              w-full
              sm:w-auto
              px-12
              py-3
              rounded-full
              border
            "
          >
            Cancel
          </button>

          <button
            className="
              w-full
              sm:w-auto
              px-12
              py-3
              rounded-full
              bg-orange-300
              hover:bg-orange-400
            "
          >
            Add Package
          </button>
        </div>

      </div>
    </div>
  );
};

export default EditPackageModal;