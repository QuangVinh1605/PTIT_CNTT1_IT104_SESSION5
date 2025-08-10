class Student{
    id: string;
    age: number;
    email: string;

    constructor(id: string, age: number, email: string) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
    displayInfor():void {
        console.log(`id:${this.id}`);
        console.log(`age:${this.age}`);
        console.log(`email"${this.email}`);
        
        
    }

}

let students: Student[] = [];

students.push(new Student("st1", 20, "nguyenvinh@gmail.com"));
students.push(new Student("st2", 19, "nhv16052006@gmail.com"));
students.push(new Student("st3", 22, "vinhdeptraivcl@gmail.com"));

for (const student of students) {
    student.displayInfor();
}
