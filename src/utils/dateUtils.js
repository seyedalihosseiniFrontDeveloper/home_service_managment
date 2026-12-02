import moment from "moment";

export const shortDate = (day = 0) => {
  return moment().add(day, "days").format("YYYY/MM/DD");
};
export const convertDate = (date) => {
  return moment(date).format("DD MMMM YYYY");
};
export const convert_AM_PM_Time = (date) => {
  return moment(date).format("LT");
};
