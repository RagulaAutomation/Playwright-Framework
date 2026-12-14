let str:string = "Ragula";
let revrs:string=" ";
for(let i=str.length-1; i>=0; i--)
{
    revrs=revrs+str[i];
}

console.log("Reversed string:", revrs);


//Duplicate characters removal from string

let str1:string = "Programing";
let result:string = "";
for(let i=0; i<str1.length; i++)
{
    if(result.indexOf(str1[i])=== -1)
    {
        result =result+ str1[i];
    }       
}
console.log("Original string:", str1);
console.log("String after removing duplicates:", result);