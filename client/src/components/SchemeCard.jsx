const SchemeCard = ({ scheme }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6">
      <h2 className="text-xl font-bold text-indigo-600 mb-2">
        {scheme.name}
      </h2>

      <p className="text-gray-600 mb-3 line-clamp-3">
        {scheme.description}
      </p>

      <div className="flex justify-between items-center mt-4">
        <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
          Eligible
        </span>

        <a
          href={scheme.link}
          target="_blank"
          className="text-indigo-600 font-semibold"
        >
          View →
        </a>
      </div>
    </div>
  );
};
