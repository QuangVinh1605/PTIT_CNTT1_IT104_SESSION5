class Vehicle{
    name: string;
    year: number;
    company: string;

    constructor(name: string, year: number, company: string) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
    displayInfor(): void{
        console.log(`ten phuong tien: ${this.name}`);
        console.log(`nam san xuat: ${this.year}`);
        console.log(`hang xe: ${this.company}`);
        
        
        
    }
}
const vehicle1 = new Vehicle("a7", 2024, "AUDI");
const vehicle2 = new Vehicle("vf7", 2025, "VINFAST");

vehicle1.displayInfor();
vehicle2.displayInfor();