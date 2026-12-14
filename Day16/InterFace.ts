interface Person
{
    name: string;
    age: number;
}
let student: Person={
    name:"Naidu",
    age:30
}

console.log(student.name);
console.log(student.age);
console.log("All:", student);


// 2. Optional Properties in Interface

interface Employee
{
    eid: number;
    eName: string;
    eSalary?: number; // Optional property
}

let emp:Employee={
    eid:123,
    eName:"Naidu"
}

let emp1:Employee={
    eid:123,
    eName:"Naidu",
    eSalary:50000
}
console.log("Optional Properties InterFace:==========================");
console.log(emp.eid, emp.eName); 
console.log("Optional Properties1:", emp1.eid, emp1.eName, emp1.eSalary); 





// 3. Readonly Properties in Interface
interface ReadonlyPerson {
       title: string;
       readonly id: number; // Readonly property

       display(): void; // Method signature
}

let red: ReadonlyPerson = {
    title: "Playwright",
    id: 123,

    display():void
    {
       // console.log(`Title: ${this.title}, ID: ${this.id}`);
       console.log(red.id, red.title);
    }
};

console.log(red.title);
console.log(red.id);

console.log("After changing===========================");
red.title ="TypeScript"; // This is allowed
red.display();
console.log
// red.id = 456; // This will cause a compile-time error


// 4. Function Types in Interface
interface MathOperation {
    (x: number, y: number): number; // Function signature
}

let add: MathOperation = function (x: number, y: number): number {
    return x + y;
}

console.log("Function Types in Interface:==========================");
console.log("Addition:", add(5, 3)); // Output: 8   

// 5. Indexable Types in Interface
interface StringArray {
    [index: number]: string; // Index signature
}

let myArray: StringArray = ["Hello", "World"];
console.log("Indexable Types in Interface:==========================");
console.log(myArray[0]);    


// 6. Extending Interfaces
interface Animal {
    name: string;

}

interface Dog extends Animal 
{
     name: string;
     breed: string;
}

let myDog: Dog = {
    name: "Buddy",
    breed: "Golden Retriever" 
}

console.log(myDog.name); // Output: Buddy
console.log(myDog.breed); // Output: Golden Retriever   
console.log(myDog); // Output: { name: 'Buddy', breed: 'Golden Retriever' }



//interface implementation in class
interface Shape {
    area: number;
    detailsInfo(): void;
}
class Circle implements Shape {
    area: number;
    radius: number;
    constructor(area: number, radius: number) {
        this.area = area;
        this.radius = radius;
    }
    detailsInfo()
    {
        console.log(`Area: ${this.area}, Radius: ${this.radius}`);
    }
   
}

let circle = new Circle(78.5, 5);
console.log(circle.area);
console.log
circle.detailsInfo();