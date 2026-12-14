let strs: string = "Java Selenium TypeScript Playwright";
let words: string[] = strs.split(" ");
let results: string = "";
for (let word of words) 
    {
    let reverseWord: string = "";
    for (let i:number = word.length - 1; i >= 0; i--) 
        {
        reverseWord = reverseWord + word.charAt(i);
        }
    results = results + reverseWord + " ";
        }
console.log(results);
