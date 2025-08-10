"use strict";
class _Vehicle {
    constructor(id, name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
        this.id = id;
    }
    displayInfor() {
        console.log(`id:${this.id}`);
        console.log(`ten phuong tien: ${this.name}`);
        console.log(`nam san xuat: ${this.year}`);
        console.log(`hang xe: ${this.company}`);
    }
}
const myVehicle1 = new _Vehicle(1, "a7", 2024, "audi");
const myVehicle2 = new _Vehicle(2, "vf7", 2025, "vinfast");
myVehicle1.displayInfor();
myVehicle2.displayInfor();
