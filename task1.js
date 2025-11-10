function isPrime(num) {
 if (num < 2) return false;
 for (let i = 2; i <= Math.sqrt(num); i++) {
  if (num % i === 0) return false;
 }
 return true;
}

// Buat array 1–100
const numbers = Array.from({ length: 100 }, (_, i) => i + 1);

// Proses dan cetak hasil
const result = numbers
 .reverse()
 .filter((n) => !isPrime(n)) // hilangkan bilangan prima
 .map((n) => {
  if (n % 15 === 0) return "FooBar";
  if (n % 3 === 0) return "Foo";
  if (n % 5 === 0) return "Bar";
  return n;
 })
 .join(" ");

console.log(result);
