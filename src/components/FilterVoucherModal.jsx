import { useState } from "react";
import { FaTimes } from "react-icons/fa";

const FilterVoucherModal = ({ show, setShow, onApply }) => {
  const [filterBy, setFilterBy] = useState("Pending");
  const [type, setType] = useState("Active");

  if (!show) return null;

  const handleAdd = () => {
    onApply({
      filterBy,
      type,
    });

    setShow(false);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white w-[420px] rounded-2xl p-6 shadow-xl">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-semibold">
            Filter
          </h2>

          <button onClick={() => setShow(false)}>
            <FaTimes className="text-gray-600 text-lg" />
          </button>

        </div>

        {/* Filter By */}

        <div className="mb-5">

          <label className="block font-semibold mb-2">
            Filter By
          </label>

          <select
            value={filterBy}
            onChange={(e) => setFilterBy(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 outline-none"
          >
            <option>Pending</option>
            <option>Basic</option>
            <option>Standard</option>
            <option>Premium</option>
          </select>

        </div>

        {/* Type */}

        <div className="mb-8">

          <label className="block font-semibold mb-2">
            Type
          </label>

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 outline-none"
          >
            <option>Active</option>
            <option>Block</option>
          </select>

        </div>

        {/* Buttons */}

        <div className="flex justify-end gap-3">

          <button
            onClick={() => setShow(false)}
            className="px-6 py-2 border rounded-lg hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={handleAdd}
            className="px-6 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600"
          >
            Add
          </button>

        </div>

      </div>

    </div>
  );
};

export default FilterVoucherModal;