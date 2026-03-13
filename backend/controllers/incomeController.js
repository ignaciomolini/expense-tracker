const Income = require("../models/Income");
const XLSX = require("xlsx");

//Add income
exports.addIncome = async (req, res) => {
  const userId = req.user.id;

  try {
    const { icon, source, amount, date } = req.body;

    //Validate
    if (!source || !amount || !date) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newIncome = new Income({
      userId,
      icon,
      source,
      amount,
      date: new Date(date),
    });

    await newIncome.save();
    res.status(201).json(newIncome);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error saving new income", error: err });
  }
};

//Get all income
exports.getAllIncomes = async (req, res) => {
  const userId = req.user.id;

  try {
    const incomes = await Income.find({ userId }).sort({ date: -1 });
    res.status(200).json(incomes);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error getting all incomes", error: err });
  }
};

//Download income excel
exports.downloadIncomeExcel = async (req, res) => {
  const userId = req.user.id;

  try {
    const incomes = await Income.find({ userId }).sort({ date: -1 });

    //Prepare data for excel
    const excelData = incomes.map((item) => ({
      Source: item.source,
      Amount: item.amount,
      Date: item.date,
    }));

    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(excelData);
    XLSX.utils.book_append_sheet(workbook, worksheet, "Income");

    XLSX.writeFile(workbook, "income_details.xlsx");

    res.download("income_details.xlsx");
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error downloading income excel", error: err });
  }
};

//Delete income
exports.deleteIncome = async (req, res) => {
  try {
    await Income.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Income deleted successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error deleting income", error: err });
  }
};
