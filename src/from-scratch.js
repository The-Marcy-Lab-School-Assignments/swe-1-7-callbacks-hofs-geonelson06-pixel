// Create callback functions for Higher-Order Functions:
const logEachValue = (values) => {
  values.forEach((value, index) => {
    console.log(`Value: ${value}, index: ${index}`);
  });

 };

const makePeopleHappy = (people) => {
  people.forEach(person => {
    person.isHappy = true;
  });

 };

const getEvenNumbers = (numbers) => {
  return numbers.filter(num => num % 2 === 0);

 };

const doubleEveryNumber = (numbers) => {
  return numbers.map(num => num * 2);

 };

const convertToBooleans = (values) => {
  return values.map(value => Boolean(value));

 };

// Create your own Higher Order Functions:
const myForEach = (array, callback) => {
  for (let i = 0; i < array.length; i++) {
    callback(array[i]);
  };

 };

const myMap = (array, transform) => {
  const newArray = [];

  for (let i = 0; i < array.length; i++) {
    const newValue = transform(array[i]);
    newArray.push(newValue);
  }

  return newArray;

 };

const myFilter = (array, test) => {
  const newArray = [];

  for (let i = 0; i < array.length; i++) {
    if (test(array[i])) {
      newArray.push(array[i]);
    }
  }

  return newArray;

 };

const myFind = (array, test) => {
  for (let i = 0; i < array.length; i++) {
    if (test(array[i])) {
      return array[i];
    }
  }
  return undefined;

 };

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};
