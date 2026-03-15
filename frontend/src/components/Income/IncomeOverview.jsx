import { useState, useEffect } from "react";
import CustomBarChart from "../Charts/CustomBarChart";
import { prepareChartData } from "../../utils/helper";
import { LuPlus } from "react-icons/lu";

const IncomeOverview = ({ transactions, onAddIncome }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const result = prepareChartData(transactions, "income");
    setChartData(result);
    return () => {};
  }, [transactions]);

  return (
    <div className="card">
      <div className="flex justify-between items-center">
        <div className="">
          <h5 className="text-lg">Resumen de Ingresos</h5>
          <p className="text-xs text-gray-400 mt-0.5">
            Analiza tus ganancias a lo largo del tiempo y tus tendencias de ingresos.
          </p>
        </div>

        <button className="add-btn" onClick={onAddIncome}>
          <LuPlus className="text-lg" />Agregar Ingreso
        </button>
      </div>
      <div className="mt-10">
        <CustomBarChart data={chartData} />
      </div>
    </div>
  );
};

export default IncomeOverview;
