import CustomPieChart from "../Charts/CustomPieChart";

const COLORS = ["#875CF5", "#FF6900", "#FA2C37"];

const FinanceOverview = ({ totalBalance, totalIncome, totalExpense }) => {
  const balanceData = [
    { name: "Balance Total", amount: totalBalance },
    { name: "Ingresos Totales", amount: totalIncome },
    { name: "Gastos Totales", amount: totalExpense },
  ];

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Saldo Total</h5>
      </div>
      <CustomPieChart
        data={balanceData}
        label="Balance Total"
        totalAmount={`${totalBalance}`}
        colors={COLORS}
        showTextAnchor
      />
    </div>
  );
};

export default FinanceOverview;
