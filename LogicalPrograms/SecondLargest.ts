 let arr:number[] = [10, 20, 30, 40, 50];
let largest:number = 0;
let secondLargest:number = 0;
for(let num of arr)
{
    if(num>largest)
    {
        secondLargest=largest;
        largest=num;
    }
    else if(num>secondLargest && num!==largest)
    {
        secondLargest=num;
    }       

}
console.log("Largest number:", largest);
console.log("Second Largest number:", secondLargest);
