//parent class
class Car
{
    name:string;
    model:string;
    color:string;
    constructor(name:string,model:string, color:string)
    {
        this.name=name;
        this.model=model;
        this.color=color;
    }
    start()
{
    console.log("car is started");
}
stop()
{
    console.log("parent car is stopped");
}
displayinforamation()
{
    console.log(`car Name: ${this.name} , car Model: ${this.model} , car Color: ${this.color}`);
}
}

//child class
class wolswagen extends Car
{
    year:number;
    constructor(name:string, model:string,color:string,year:number)
    {
        super(name,model,color);
        this.year=year;
    }
    start()
    {
        console.log("wolswagen is started");
    }
    yom()
    {
        console.log(`car Name: ${this.name} , car Model: ${this.model} , car Color: ${this.color} , car Year: ${this.year}`);
    }
}

let wols1=new wolswagen("wolswagen","polo","red",2020);
wols1.start();  //child class method will be called because it is overridden in child class
wols1.stop(); //parent class method will be called because it is not overridden in child class
wols1.displayinforamation(); //parent class method will be called because it is not overridden in child class
wols1.yom(); //child class method will be called because it is defined in child class

// parent class variable can hold child class object but child class variable cannot hold parent class object
let car:Car=new wolswagen("wolswagen","virtus","red",2027);
car.displayinforamation(); //parent class method will be called because it is not overridden in child class
car.start(); //child class method will be called because it is overridden in child class

//car.yom(); //error because parent class variable cannot access child class method
//not accessible yom() defeined in the child class but not there in the parent class