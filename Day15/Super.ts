class Parent
{
 num:number=10;
 nums:number=100;
 static sID:number=101;

 constructor()
 {
 console.log("parent class constructor");
 }
 display()
 {
    console.log("this is display() method of parent class");
 }
}

class Child extends Parent
{
    num:number=20;
    constructor() 
    {
        //super(); //if we don't call super() then it will give error because parent class constructor will not be called
        super(); //if we call super() then it will call parent class constructor and then child class constructor will be called
        console.log("child class constructor");
    }
    show()
    {
        console.log("this is show() method of child class");
        //console.log(super.sID); //super.sID will give error because sID is a static property of parent class    
    }
    //overriding parent class method
    display()
    {
         console.log("this is display() method of child class");
        super.display();
        console.log(`child variable: ${this.num}`);
        console.log(`parent variable nums using this: ${this.nums}`);
         //super.sID will give error because sID is a static property of parent class
       // console.log(super.num);//super.num will give error because num is not a static property of parent class
        console.log("this is display() method of child class");
    }
}

let obj=new Child();
obj.show();
obj.display(); 