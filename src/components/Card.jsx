
const Card = ({ title, value }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300
                    p-4 sm:p-6
                    min-h-[105px] sm:min-h-[140px]
                    flex flex-col justify-center">

      <h2 className="text-base sm:text-xl lg:text-2xl font-semibold text-gray-600">
        {title}
      </h2>

      <h1 className="text-3xl sm:text-5xl font-bold mt-2 sm:mt-4 text-gray-900">
        {value}
      </h1>

    </div>
  );
};

export default Card;