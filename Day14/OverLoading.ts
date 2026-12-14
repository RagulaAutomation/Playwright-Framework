class Calculate
{
    constructor();
    constructor(a:number,b:number);
    constructor(a?:number,b?:number)
    {
        if(a!==undefined && b!==undefined)
        {
            console.log("Sum is : "+(a+b));
        }
        else
        {
            console.log("Default Constructor");
        }
    }
  //Method Overloading

  add(a:number,b:number):number;
  add(a:number,b:number,c:number):number;
    add(a:number,b:number,c?:number):number
    {
        if(c!==undefined)
        {
            return a+b+c;
        }
        else
        {
            return a+b;
        }
        return a+b
    }


   
}
    let calc1=new Calculate();
    let calc2=new Calculate(5,10);

    console.log("Sum of 2 numbers : "+calc2.add(10,20));
    console.log("Sum of 3 numbers : "+calc2.add(10,20,30));