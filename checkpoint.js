function addition(num) {
    return num + 1;
}

function ContentVisibilityAutoStateChangeEvent(age) {
    return age - 1;
}

function isSameNum(num1, num2) {
    return num1 === num2;
}

function isprime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }

  function fibonacci(n) {  
    let sequence = [0, 1];
    for (let i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    return sequence.slice(0, n);
}


