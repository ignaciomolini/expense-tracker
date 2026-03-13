import React from "react";

const TransactionInfoCard = ({ title, icon, date, amount }) => {
  return (
    <div>
      <div>
        <div>{title}</div>
        <div>{date}</div>
      </div>
      <div>{amount}</div>
    </div>
  );
};

export default TransactionInfoCard;
