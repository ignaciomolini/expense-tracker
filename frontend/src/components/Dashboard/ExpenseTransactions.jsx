import { LuArrowRight } from "react-icons/lu";
import TransactionInfoCard from "../Cards/TransactionInfoCard";
import moment from "moment";

const ExpenseTransactions = ({ transactions, onSeeMore }) => {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Expenses</h5>
        <button onClick={onSeeMore} className="card-btn">
          See All <LuArrowRight className="text-base" />
        </button>
      </div>
      <div className="mt-6">
        {transactions?.slice(0, 4)?.map((expense) => {
          return (
            <TransactionInfoCard
              key={expense._id}
              title={expense.title}
              icon={expense.icon}
              date={moment(expense.date).format("DD/MM/YYYY")}
              amount={expense.amount}
              type="expense"
              hideDeleteBtn
            />
          );
        })}
      </div>
    </div>
  );
};

export default ExpenseTransactions;
