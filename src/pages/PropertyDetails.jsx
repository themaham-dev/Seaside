
import { useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate, useLocation } from "react-router-dom";

import {
  FaChevronLeft,
  FaChevronRight,
  FaMapMarkerAlt,
  FaBed,
  FaStar,
  FaArrowLeft,
} from "react-icons/fa";

import property1 from "../assets/property/property1.jpg";
import property2 from "../assets/property/property2.jpg";
import property3 from "../assets/property/property3.jpg";
import property4 from "../assets/property/property4.jpg";
import property5 from "../assets/property/property5.jpg";

const images = [
  property1,
  property2,
  property3,
  property4,
  property5,
];

const PropertyDetails = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const navigate = useNavigate();
const location = useLocation();

  const nextImage = () => {
    setCurrentImage((currentImage + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((currentImage - 1 + images.length) % images.length);
  };

  return (
    <div className="min-h-screen bg-cyan-300 p-3 sm:p-5 md:p-6">
      <Navbar active="vouchers" />

      {/* Back Button */}
      <div className="mt-6 mb-4">
       <button
  onClick={() => navigate(-1)}
  className="flex items-center justify-center gap-2 bg-white text-black px-5 py-3 rounded-xl w-full sm:w-fit"
>
  <FaArrowLeft />
  Back
</button>
      </div>

      {/* Heading */}
      <h1 className="text-2xl sm:text-3xl text-white underline underline-offset-8 mb-5">
        Leisure Home Details
      </h1>

      <div className="bg-white rounded-3xl p-4 sm:p-5 md:p-6 shadow-xl">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-5 mb-6">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black text-red-500 flex items-center justify-center text-2xl sm:text-3xl shrink-0">
              <FaStar />
            </div>

            <div>
              <h2 className="font-bold text-xl sm:text-2xl">
                Sunset Serenity
              </h2>

              <p className="text-gray-500 text-sm leading-6">
                08/20/2024
                <br className="sm:hidden" />
                <span className="hidden sm:inline">&nbsp;&nbsp;</span>
                6391 Elgin St. Celina, Delaware 10299
              </p>
            </div>
          </div>

          <div className="bg-yellow-200 px-4 py-2 rounded-full font-semibold w-fit">
            ★ 4.5
          </div>
        </div>

        {/* Image Slider */}
        <div className="relative">
          <img
            src={images[currentImage]}
            alt=""
            className="w-full h-60 sm:h-80 md:h-[430px] rounded-3xl object-cover"
          />

          {/* Previous */}
          <button
            onClick={prevImage}
            className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 bg-yellow-200 w-10 h-10 sm:w-12 sm:h-12 rounded-full shadow-lg"
          >
            <FaChevronLeft className="mx-auto text-sm sm:text-base" />
          </button>

          {/* Next */}
          <button
            onClick={nextImage}
            className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 bg-yellow-200 w-10 h-10 sm:w-12 sm:h-12 rounded-full shadow-lg"
          >
            <FaChevronRight className="mx-auto text-sm sm:text-base" />
          </button>
        </div>

        {/* Thumbnails */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mt-5">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt=""
              onClick={() => setCurrentImage(index)}
              className={`h-24 sm:h-28 w-full rounded-xl object-cover cursor-pointer border-4 ${
                currentImage === index
                  ? "border-orange-500"
                  : "border-transparent"
              }`}
            />
          ))}
        </div>

        {/* Continue with Details Section in Part 2 */}
        {/* Details */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          {/* Left Side */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                Luxury Lodge
              </h2>

              <span className="text-orange-500 text-3xl md:text-4xl font-bold">
                $75,000
              </span>
            </div>

            {/* Property Info */}
            <div className="mt-6 space-y-4 text-gray-700">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 shrink-0" />
                <span>The Flying Horseshoe Caravan Park</span>
              </div>

              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 shrink-0" />
                <span>Stockton, New Hampshire</span>
              </div>

              <div className="flex items-center gap-3">
                <FaBed />
                <span>2 Bedrooms</span>
              </div>
            </div>

            {/* Key Features */}
            <h3 className="text-2xl md:text-3xl font-bold mt-8 mb-4">
              Key Features
            </h3>

            <div className="flex flex-wrap gap-3">
              {[
                "Pet Friendly",
                "Beautiful Wraparound Decking",
                "Fully Furnished",
                "12 Month Park",
                "Private Parking",
                "Decking",
                "Dog Walking",
                "WiFi",
                "Family Friendly",
                "Pet Friendly",
                "Beautiful Wraparound Decking",
                "Fully Furnished",
                "12 Month Park",
              ].map((item) => (
                <span
                  key={item}
                  className="bg-gray-100 px-4 sm:px-6 py-2 rounded-xl text-sm sm:text-base font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right Side */}
          <div>
            <iframe
              title="Google Map"
              src="https://www.google.com/maps?q=Manchester,Kentucky&output=embed"
              className="w-full h-60 md:h-72 rounded-3xl border-0"
              loading="lazy"
              allowFullScreen
            ></iframe>

            <h2 className="text-2xl md:text-3xl font-bold mt-6">
              Description
            </h2>

            <p className="text-gray-600 mt-4 leading-7 md:leading-8 text-sm md:text-base">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Doloremque officiis beatae, consequatur autem recusandae illum
              asperiores ratione explicabo. Voluptatem ipsam deserunt eligendi
              recusandae, libero cumque, praesentium minus dignissimos quis,
              neque tempora.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;