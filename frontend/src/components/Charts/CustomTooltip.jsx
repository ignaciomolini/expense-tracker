const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-2 rounded-lg shadow-md border border-gray-300 text-sm">
        <p className="font-semibold text-purple-800">{payload[0].name}</p>
        <p className=" text-gray-600">
          Amount:{" "}
          <span className="font-medium text-gray-900">${payload[0].value}</span>
        </p>
      </div>
    );
  }
  return null;
};

export default CustomTooltip;
