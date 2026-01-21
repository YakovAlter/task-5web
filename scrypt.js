function countVowels(str) {
    let count = 0;
    let vowels = "aeiouAEIOU";

    for (let i = 0; i < str.length; i++) {
        let letter = str[i];
        if (vowels.includes(letter)) {
            count = count + 1;
        }
    }
    return count;
}
console.log(("Task 1)"),countVowels("Hello World"));


function secondLargest(arr) {
    arr.sort(function(a, b) {
        return b - a;
    });
    return arr[1];
}
console.log(("Task 2)"),secondLargest([10, 40, 30, 20, 50]));


function isAnagram(str1, str2) {
    let sorted1 = str1.split('').sort().join('');
    let sorted2 = str2.split('').sort().join('');

    if (sorted1 === sorted2) {
        return true;
    } else {
        return false;
    }
}
console.log(("Task 3)"),isAnagram("listen", "silent"));


function twoSum(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] === target) {
                return [i, j];
            }
        }
    }
}
console.log(("Task 4)"),twoSum([2, 7, 11, 15], 9));


function isPalindrome(str) {
    let reversedStr = str.split('').reverse().join('');
    
    if (str === reversedStr) {
        return true;
    } else {
        return false;
    }
}
console.log(("Task 5)"),isPalindrome("racecar"));


function toRoman(num) {
    let numbers = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
    let romans =  ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"];
    
    let result = "";

    for (let i = 0; i < numbers.length; i++) {
        while (num >= numbers[i]) {
            result = result + romans[i];
            num = num - numbers[i];
        }
    }
    return result;
}

function showRomanNumber() {
    let inputElement = document.getElementById("myInput");
    let resultDiv = document.getElementById("result");
    
    let number = parseInt(inputElement.value);

    if (isNaN(number) || number > 3999) {
        resultDiv.innerText = "Будь ласка, введіть коректне число!";
    } else {
        let romanValue = toRoman(number);
        resultDiv.innerText = romanValue;
    }
}