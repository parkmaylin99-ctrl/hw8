function getMaxValue(numbers) {
  let max = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
      max = numbers[i];
    }
  }
  return max;
}
var arr1 = [3, 8, 1];
console.log(`Максимум из arr1: ${getMaxValue(arr1)}`);

var arr2 = [100, 50, 200, 10];
console.log(`Максимум из arr2: ${getMaxValue(arr2)}`);

var arr3 = [-7, -2, -10];
console.log(`Максимум из arr3: ${getMaxValue(arr3)}`);