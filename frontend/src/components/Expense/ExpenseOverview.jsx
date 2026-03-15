import { useState, useEffect } from "react";
import CustomLineChart from "../Charts/CustomLineChart";
import { prepareChartData } from "../../utils/helper";
import { LuPlus } from "react-icons/lu";

const ExpenseOverview = ({ transactions, onAddExpense }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const result = prepareChartData(transactions, "expense");
    setChartData(result);
    return () => {};
  }, [transactions]);

  return (
    <div className="card">
      <div className="flex justify-between items-center">
        <div className="">
          <h5 className="text-lg">Resumen de Gastos</h5>
          <p className="text-xs text-gray-400 mt-0.5">
            Analiza tus gastos a lo largo del tiempo y tus tendencias de consumo.
          </p>
        </div>

        <button className="add-btn" onClick={onAddExpense}>
          <LuPlus className="text-lg" />Agregar Gasto
        </button>
      </div>
      <div className="mt-10">
        <CustomLineChart data={chartData} />
      </div>
    </div>
  );
};

export default ExpenseOverview;
