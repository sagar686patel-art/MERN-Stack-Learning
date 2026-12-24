function isPrime(num) {
    if(num < 2)
    {
        return false;
    }
    for (let i = 2; i <= num / 2; i++) {
        if (num % i == 0) return false;
    }
    return true;
}
let check = true;

let num = 1;
let i = 2;
while(i <= num/2)
{
    if(num%i == 0)
    {
        console.log(`${num}  is  not  Prime!!!!`);
        break;
    }
    i++;
}

if(i > num/2)
{
    console.log(`${num}  is  Prime!!!!`);
}

console.log(isPrime(2));
