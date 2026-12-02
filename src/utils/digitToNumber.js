const DigitToNumber = (value) => {
  return new Intl.NumberFormat("en-US").format(value);
};
export default DigitToNumber;
