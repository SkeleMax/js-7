let numbers = [1, 2, 3];
numbers[1] = 10;
console.log(numbers);

let strings = ["Привіт", "Світ", "JS"];
strings.push("Масив");
console.log(strings);

let nums = [5, 10, 15, 20];
let sum = 0;
for (let i = 0; i < nums.length; i++) {
  sum += nums[i];
}
console.log("Сума:", sum);

let arr5 = [2, 4, 6, 8, 10];
for (let i = 0; i < arr5.length; i++) {
  console.log(arr5[i]);
}

let words = ["котик", "машина", "програмування", "літо", "телефон"];
for (let i = 0; i < words.length; i++) {
  if (words[i].length > 5) {
    console.log(words[i]);
  }
}

let arr10 = [3, 56, 12, 89, 24, 7, 101, 45, 67, 1];
let max = arr10[0];
for (let i = 1; i < arr10.length; i++) {
  if (arr10[i] > max) {
    max = arr10[i];
  }
}
console.log("Максимальне значення:", max);

let arr10nums = [11, 22, 33, 44, 55, 66, 77, 88, 99, 100];
for (let i = 0; i < arr10nums.length; i++) {
  if (arr10nums[i] % 2 === 0) {
    console.log(arr10nums[i]);
  }
}
