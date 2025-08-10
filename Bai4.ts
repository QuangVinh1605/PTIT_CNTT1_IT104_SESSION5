class _Vehicle{
    public name: string;
    protected year: number;
    private company: string;
    public readonly id: number;

    constructor(id:number,name: string, year: number, company: string) {
        this.name = name;
        this.year = year;
        this.company = company;
        this.id = id;
    }
    displayInfor(): void{
        console.log(`id:${this.id}`);
        console.log(`ten phuong tien: ${this.name}`);
        console.log(`nam san xuat: ${this.year}`);
        console.log(`hang xe: ${this.company}`);
        
        
        
    }
}
const myVehicle1 = new _Vehicle(1,"a7", 2024, "audi");
const myVehicle2 = new _Vehicle(2,"vf7", 2025, "vinfast");
myVehicle1.displayInfor();
myVehicle2.displayInfor();