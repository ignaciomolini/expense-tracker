import moment from "moment";

export const validateEmail = (email) => {
  const re =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(email);
};

export const getInitials = (name) => {
  if (!name) return "";
  const words = name.split(" ");
  let initials = "";
  for (let i = 0; i < Math.min(words.length, 2); i++) {
    initials += words[i][0];
  }
  return initials.toUpperCase();
};

export const addThousandsSeparator = (number) => {
  if (number === null || isNaN(number)) return "";
  const [integerPart, fractionPart] = number.toString().split(".");
  const formattedIntegerPart = integerPart.replace(
    /\B(?=(\d{3})+(?!\d))/g,
    ",",
  );

  return fractionPart
    ? `${formattedIntegerPart}.${fractionPart}`
    : formattedIntegerPart;
};

export const prepareChartData = (data = [], type) => {
  const sortedData = [...data].sort(
    (a, b) => new Date(a.date) - new Date(b.date),
  );
  const typeKey = type === "expense" ? "category" : "source";

  const chartData = sortedData.map((item) => ({
    month: moment(item?.date).format("DD/MM/YYYY"),
    [typeKey]: item?.[typeKey],
    amount: item?.amount,
  }));
  return chartData;
};

export const translateType = (type) => {
  switch (type.toLowerCase()) {
    case "expense":
      return "Gastos";
    case "income":
      return "Ingresos";
    case "dashboard":
      return "Panel";
    case "logout":
      return "Cerrar sesión";
    default:
      return type;
  }
};
