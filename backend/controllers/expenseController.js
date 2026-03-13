const Expense = require("../models/Expense");
const XLSX = require("xlsx");

//Add expense
exports.addExpense = async (req, res) => {
  const userId = req.user.id;

  try {
    const { icon, category, amount, date } = req.body;

    //Validate
    if (!category || !amount || !date) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newExpense = new Expense({
      userId,
      icon,
      category,
      amount,
      date: new Date(date),
    });

    await newExpense.save();
    res.status(201).json(newExpense);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error saving new expense", error: err });
  }
};

//Get all expenses
exports.getAllExpenses = async (req, res) => {
  const userId = req.user.id;

  try {
    const expenses = await Expense.find({ userId }).sort({ date: -1 });
    res.status(200).json(expenses);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error getting expenses", error: err });
  }
};

//Download expense excel
exports.downloadExpenseExcel = async (req, res) => {
  const userId = req.user.id;

  try {
    const expenses = await Expense.find({ userId }).sort({ date: -1 });

    //Prepare data for excel
    const excelData = expenses.map((item) => ({
      Category: item.category,
      Amount: item.amount,
      Date: item.date,
    }));

    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(excelData);
    XLSX.utils.book_append_sheet(workbook, worksheet, "Expense");

    XLSX.writeFile(workbook, "expense_details.xlsx");

    res.download("expense_details.xlsx");
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error downloading expense excel", error: err });
  }
};

//Delete expense
exports.deleteExpense = async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Expense deleted successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error deleting expense", error: err });
  }
};
