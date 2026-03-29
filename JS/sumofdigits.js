function sumOfDigits(num) {
    let sum = 0;

    while (num > 0) {
        let digit = num % 10;   // get last digit
        sum = sum + digit;      // add to sum
        num = (num - digit) / 10; // remove last digit
    }

    console.log("Sum of digits:", sum);
}

// Example
sumOfDigits(1234); // 10