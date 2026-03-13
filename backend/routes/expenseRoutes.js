const express = require("express");
const {
  addExpense,
  getAllExpenses,
  downloadExpenseExcel,
  deleteExpense,
} = require("../controllers/expenseController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/add", protect, addExpense);
router.get("/get-all", protect, getAllExpenses);
router.get("/download-excel", protect, downloadExpenseExcel);
router.delete("/:id", protect, deleteExpense);

module.exports = router;
