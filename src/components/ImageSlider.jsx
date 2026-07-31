import { FaMapMarkerAlt, FaBed } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const LeisureHomeCard = ({
  image,
  name,
  address,
  bedrooms,
  price,
}) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-[30px] p-3 shadow-lg">

      {/* Image */}
      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full h-48 object-cover rounded-[25px]"
        />

        {/* Logo */}
        <div className="absolute top-3 left-3 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow">
          <span className="text-[8px] text-center font-semibold text-blue-600">
            Pleasure
            <br />
            Beach
          </span>
        </div>

        {/* Price */}
        <div className="absolute bottom-3 right-3 bg-yellow-400 text-black font-semibold px-5 py-2 rounded-full text-sm">
          {price}
        </div>
      </div>

      {/* Details */}
      <div className="mt-4">
        <h2 className="text-2xl font-bold">{name}</h2>

        <div className="flex items-center gap-2 text-gray-600 text-sm mt-2">
          <FaMapMarkerAlt />
          <span>{address}</span>
        </div>

        <div className="flex items-center gap-2 text-gray-600 text-sm mt-2">
          <FaBed />
          <span>{bedrooms}</span>
        </div>
      </div>

      {/* View Property Button */}
      <button
        onClick={() => navigate("/property-details")}
        className="w-full mt-6 bg-orange-400 hover:bg-orange-500 text-white py-3 rounded-full text-lg font-medium"
      >
        View Property
      </button>

    </div>
  );
};

export default LeisureHomeCard;