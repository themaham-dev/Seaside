import { FaPlus, FaTimes } from "react-icons/fa";

const AddVoucherModal = ({ show, setShow }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-3">
      <div className="bg-white w-full max-w-[700px] max-h-[95vh] overflow-y-auto rounded-2xl p-4 md:p-6 relative">
        
        {/* Close Button */}
        <button
          onClick={() => setShow(false)}
          className="absolute top-4 right-4 text-gray-500 hover:text-black"
        >
          <FaTimes size={20} />
        </button>

        {/* Heading */}
        <h1 className="text-2xl md:text-4xl font-bold text-center mb-6 md:mb-7">
          Add Vouchers
        </h1>

        {/* Image Upload Section */}
        <div className="flex justify-center gap-6 mb-8 md:mb-10">
          <UploadBox label="Company image" />
          <UploadBox label="Voucher image" />
        </div>

        {/* Form Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          <InputField
            label="Title"
            placeholder="Enter title"
          />

          <InputField
            label="Location"
            placeholder="Enter location"
          />

          <InputField
            label="Date"
            placeholder="Enter date"
          />

          <InputField
            label="URL"
            placeholder="Enter URL"
          />

          <InputField
            label="From"
            placeholder=""
          />

          <InputField
            label="To"
            placeholder=""
          />
        </div>

        {/* Offer */}
        <div className="mt-5">
          <InputField
            label="Offer"
            placeholder=""
          />
        </div>

        {/* Description */}
        <div className="mt-5">
          <label className="font-semibold block mb-2">
            Description
          </label>

          <textarea
            placeholder="Enter description"
            className="w-full h-24 border rounded-xl p-4 outline-none resize-none"
          />
        </div>

        {/* Button */}
        <div className="flex justify-center mt-8 md:mt-10">
          <button
            className="
              bg-orange-400
              hover:bg-orange-500
              text-white
              px-10
              md:px-12
              py-3
              md:py-4
              rounded-full
              font-semibold
              w-full
              sm:w-auto
            "
          >
            Add Voucher
          </button>
        </div>

      </div>
    </div>
  );
};

const UploadBox = ({ label }) => {
  return (
    <div className="text-center">
      <div className="w-24 h-24 bg-gray-100 rounded-xl flex items-center justify-center">
        <button className="w-10 h-10 rounded-full bg-orange-400 text-white flex items-center justify-center text-2xl">
          <FaPlus />
        </button>
      </div>

      <p className="text-gray-400 text-xs mt-2">
        {label}
      </p>
    </div>
  );
};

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

export default AddVoucherModal;