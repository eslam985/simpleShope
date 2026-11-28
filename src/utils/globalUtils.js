const cleanStr = (str) => (str ? str.toLocaleLowerCase().trim() : "");
const saveToStorage = (key, value) =>
  localStorage.setItem(key, JSON.stringify(value));

const generateRandomString = (maxLength = 6) => {
  const char = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let array = [];

  for (let i = 0; i < maxLength; i++) {
    let indexCharRandom = Math.floor(Math.random() * char.length);
    let str = char[indexCharRandom];
    array.push(str);
  }

  return array.join("");
};

const generateRandomNumber = (number = 9e10) =>
  Math.floor(Math.random() * number + 1);

const createId = () => {
  const randomStr1 = generateRandomString();
  const randomStr2 = generateRandomString();
  const randomNum = generateRandomNumber();

  return `${randomStr1}-${randomNum}-${randomStr2}`;
};

const getInitialProducts = () => {
  try {
    return JSON.parse(localStorage.getItem("products")) || [];
  } catch {
    return [];
  }
};

const getInitialCart = () => {
  try {
    return JSON.parse(localStorage.getItem("cart")) || [];
  } catch {
    return [];
  }
};

export {
  cleanStr,
  saveToStorage,
  createId,
  getInitialProducts,
  generateRandomNumber,
  getInitialCart,
};
