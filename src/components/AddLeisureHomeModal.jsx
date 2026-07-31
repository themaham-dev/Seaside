import one from "../assets/leisure/one.jpg";
import two from "../assets/leisure/two.jpg";
import { FaPlus, FaTimes, FaChevronDown } from "react-icons/fa";
import { useState } from "react";

const AddLeisureHomeModal = ({ show, setShow }) => {
  const [showFeatures, setShowFeatures] = useState(false);
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-3">

      <div className="bg-white w-full max-w-[900px] max-h-[95vh] overflow-y-auto rounded-2xl p-5 md:p-7 relative">

        {/* Close */}
        <button
          onClick={() => setShow(false)}
          className="absolute top-5 right-5 text-gray-500 hover:text-black"
        >
          <FaTimes size={22} />
        </button>

        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-8">
          Add Leisure Home
        </h1>

        {/* Top Images */}

    

    {/* Top Images */}

<div className="mb-8">

  <div className="grid grid-cols-3 gap-4">

    <img
      src={one}
      alt=""
      className="w-full h-36 md:h-44 rounded-2xl object-cover"
    />

    <img
      src={two}
      alt=""
      className="w-full h-36 md:h-44 rounded-2xl object-cover"
    />

    <div className="relative">

      <img
        src={one}
        alt=""
        className="w-full h-36 md:h-44 rounded-2xl object-cover brightness-50"
      />

      <button className="absolute inset-0 flex items-center justify-center">

        <div className="w-14 h-14 rounded-full bg-orange-400 text-white flex items-center justify-center text-3xl shadow-lg">

          <FaPlus />

        </div>

      </button>

    </div>

  </div>

</div>



        {/* Form */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <InputField
            label="Name"
            placeholder="Enter title"
          />

          <InputField
            label="Price"
            placeholder="£75,000"
          />

          <InputField
            label="Park Name"
            placeholder="Enter park name"
          />

          <InputField
            label="Location"
            placeholder="Enter location"
          />

          <InputField
            label="Area"
            placeholder="Enter area"
          />

          {/* Property Type */}

          <div>

            <label className="font-semibold block mb-2">
              Property Type
            </label>

            <div className="relative">

              <select className="w-full border rounded-xl p-4 outline-none appearance-none">

                <option>Touring Caravan</option>

                <option>Static Caravan</option>

                <option>Park Home</option>

                <option>Lodge</option>

              </select>

              <FaChevronDown className="absolute right-4 top-5 text-gray-400" />

            </div>

          </div>

          {/* Multi Units */}

          <div>

            <label className="font-semibold block mb-2">
              Multi Units
            </label>

            <div className="relative">

              <select className="w-full border rounded-xl p-4 outline-none appearance-none">

                <option>Select</option>

                <option>Yes</option>

                <option>No</option>

              </select>

              <FaChevronDown className="absolute right-4 top-5 text-gray-400" />

            </div>

          </div>

          <InputField
            label="Condition"
            placeholder="Enter condition"
          />

          <InputField
            label="Year Built"
            placeholder="2024"
          />

          <InputField
            label="Bath Rooms"
            placeholder="2"
          />

          <InputField
            label="Bed Rooms"
            placeholder="2"
          />

          <InputField
            label="Berth"
            placeholder="4"
          />

        </div>
               

               {/* Floor Plans */}

<div className="mt-8">

  <label className="font-semibold block mb-3">
    Floor Plans
  </label>

  <div className="grid grid-cols-3 gap-4">

    <img
      src={one}
      alt=""
      className="w-full h-36 md:h-44 rounded-2xl object-cover"
    />

    <img
      src={two}
      alt=""
      className="w-full h-36 md:h-44 rounded-2xl object-cover"
    />

    <div className="relative">

      <img
        src={one}
        alt=""
        className="w-full h-36 md:h-44 rounded-2xl object-cover brightness-50"
      />

      <button className="absolute inset-0 flex items-center justify-center">

        <div className="w-14 h-14 rounded-full bg-orange-400 text-white flex items-center justify-center text-3xl shadow-lg">

          <FaPlus />

        </div>

      </button>

    </div>

  </div>

</div>

        {/* Description */}

        <div className="mt-8">

          <label className="font-semibold block mb-2">
            Description
          </label>

          <textarea
            placeholder="Enter description..."
            className="w-full h-40 border rounded-xl p-4 outline-none resize-none"
          />

        </div>

      {/* Key Features */}

<div className="mt-8">

  <label className="font-semibold block mb-2">
    Key Features
  </label>

  <div className="border rounded-xl h-40 flex flex-col items-center justify-center">

    <button
      onClick={() => setShowFeatures(true)}
      className="w-12 h-12 rounded-full bg-orange-400 text-white flex items-center justify-center text-xl"
    >
      <FaPlus />
    </button>

    <p className="text-gray-400 mt-3">
      Add Key Features
    </p>

  </div>

</div>

        {/* Button */}

        <div className="flex justify-center mt-10">

          <button className="bg-orange-400 hover:bg-orange-500 text-white px-12 py-4 rounded-full font-semibold">

            Add Leisure Home

          </button>

        </div>

      </div>
      {/* Key Features Popup */}

{showFeatures && (

<div className="fixed inset-0 bg-black/40 flex justify-center items-center z-[999]">

  <div className="bg-white rounded-2xl w-[320px] h-[650px] p-5 relative shadow-xl">

    <button
      onClick={() => setShowFeatures(false)}
      className="absolute right-4 top-4 text-gray-500 hover:text-black"
    >
      <FaTimes size={20} />
    </button>

    <div className="mt-8 space-y-3 overflow-y-auto h-[560px] pr-2">

      {[
        "12 Month Park",
        "Number of Bedrooms",
        "Countryside Views",
        "Full Wrap Around Decking",
        "Designated Parking",
        "Double Glazing",
        "En-Suite Shower",
        "Exclusive Development",
        "Fully Furnished",
        "Fully Furnished",
        "Sea Views",
        "Patio Area",
        "Year Built ( insert the year )",
        "Storage Shed",
        "Driveway Parking",
        "Fully Residential",
        "Over 50's Development",
        "Waterside",
        "11 Month Park",
        "Disabled Access",
        "Walking Distance to the Beach",
        "Great Owners Benefits",
        "Seasonal Park",
        "Hot Tub",
        "Dog Friendly Park",
        "Low Energy Costs",
        "Tranquil Park",
        "Family Friendly Site",
        "Gated Community",
        "Amazing Views",
      ].map((item, index) => (

        <label
          key={index}
          className="flex items-center gap-3 text-gray-500 text-[15px] cursor-pointer"
        >
          <input
            type="checkbox"
            className="w-4 h-4"
          />

          {item}

        </label>

      ))}

    </div>

  </div>

</div>

)}

    </div>

  );

};

/* ---------------- Upload Box ---------------- */

const UploadImage = ({ add = false }) => {

  return (

    <div className="relative h-28 md:h-36 rounded-2xl overflow-hidden border">

      <img
        src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800"
        alt=""
        className={`w-full h-full object-cover ${
          add ? "opacity-50" : ""
        }`}
      />

      {add && (

        <button className="absolute inset-0 flex items-center justify-center">

          <div className="w-14 h-14 rounded-full bg-orange-400 text-white flex items-center justify-center text-2xl shadow-lg">

            <FaPlus />

          </div>

        </button>

      )}

    </div>

  );

};

/* ---------------- Input ---------------- */

const InputField = ({ label, placeholder }) => {

  return (

    <div>

      <label className="font-semibold block mb-2">

        {label}

      </label>

      <input
        type="text"
        placeholder={placeholder}
        className="w-full border rounded-xl p-4 outline-none"
      />

    </div>

  );

};

export default AddLeisureHomeModal;