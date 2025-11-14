let count = 0;
let n = 2;

while (count < 20) {
  if (isPrime(n)) {
    console.log(n);
    count++;
  }
  n++;
}