let n = 6
let isPrime = true
 if (n < 1){
    isPrime = false
 }else{
    for (let i = 2; i < n; i++){
        if(n % i == 0){
            isPrime = false
            break;
        }
    }
 }

 if (isPrime) {
    console.log("It Is Prime number");
 }else {
    console.log("Not a prime number")
 }