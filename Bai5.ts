class Rectangle {
    private width: number;
    private height: number;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    public getWidth(): number {
        return this.width;
    }
    public setWidth(width: number): void {
        if (width > 0) {
            this.width = width;
        } else {
            console.log("chiue rong phai lon hon 0");
        }
    }

    public getHeight(): number {
        return this.height;
    }
    public setHeight(height: number): void {
        if (height > 0) {
            this.height = height;
        } else {
            console.log("chieu dai phai lon hon 0");
        }
    }

    public getArea(): number{
        return this.width * this.height;
    }
    public getchuvi(): number{
        return 2 * (this.width + this.height);
    }
}
const rect = new Rectangle(5, 10);
console.log("Chiều rộng:", rect.getWidth());
console.log("Chiều dài:", rect.getHeight());
console.log("Chu vi:", rect.getchuvi());
console.log("Diện tích:", rect.getArea());

rect.setWidth(8);
rect.setHeight(12);

console.log("\nSau khi cập nhật:");
console.log("Chiều rộng:", rect.getWidth());
console.log("Chiều dài:", rect.getHeight());
console.log("Chu vi:", rect.getchuvi());
console.log("Diện tích:", rect.getArea());

