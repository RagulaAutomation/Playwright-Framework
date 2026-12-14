 class Student
 {
    name:string;
    readonly studentId:number;
    email?:string;
    static schoolName:string="ABC School"; 
    
    constructor(name:string,studentId:number,email?:string)
    {
        this.name=name;
        this.studentId=studentId;
        this.email=email; // if email is not provided, it will be undefined
       
    }
    displayInfo():void
    {
        console.log("Name : "+this.name);
        console.log("Student ID : "+this.studentId);
       
        if(this.email)
        {
            console.log(`Name: ${this.name}, Student ID: ${this.studentId}, Email: ${this.email}`);
        }
        else
        {
            console.log(`Name: ${this.name}, Student ID: ${this.studentId}`);
        }
        console.log(`School Name: ${Student.schoolName}`);
    }
  static changeSchoolName(newName:string):void
{
    Student.schoolName=newName;
}

}

let student1=new Student("RP naidu",101);
let student2=new Student("naidu",102,"naidu@example.com");
student1.displayInfo();
student2.displayInfo();

// try to modifying the readonly property studentId
// student1.studentId=200; // Error: Cannot assign to 'studentId' because it is a read-only property.
// Changing the school Name
Student.changeSchoolName("XYZ School");
student1.displayInfo();
student2.displayInfo();
