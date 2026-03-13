export const BASE_URL = "http://localhost:8000";

export const API_PATHS = {
  AUTH: {
    LOGIN: "/api/v1/auth/login",
    REGISTER: "/api/v1/auth/register",
    GET_USER_INFO: "/api/v1/auth/get-user",
  },
  DASHBOARD: { 
    GET_DASHBOARD_DATA: "/api/v1/dashboard",
  },
  INCOME: {
    ADD_INCOME: "/api/v1/income/add",
    GET_ALL_INCOMES: "/api/v1/income/get-all",
    DOWNLOAD_INCOME_EXCEL: "/api/v1/income/download-excel",
    DELETE_INCOME: (incomeId) => `/api/v1/income/${incomeId}`,
  },
  EXPENSE: {
    ADD_EXPENSE: "/api/v1/expense/add",
    GET_ALL_EXPENSES: "/api/v1/expense/get-all",
    DOWNLOAD_EXPENSE_EXCEL: "/api/v1/expense/download-excel",
    DELETE_EXPENSE: (expenseId) => `/api/v1/expense/${expenseId}`,
  },
  IMAGE: {
    UPLOAD_IMAGE: "/api/v1/auth/upload-image",
  }
};
