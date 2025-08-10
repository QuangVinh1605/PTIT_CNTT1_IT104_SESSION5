class Book {
    private id: number;
    private title: string;
    private author: string;

    constructor(id: number, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
    }

    public getId(): number {
        return this.id;
    }

    public getTitle(): string {
        return this.title;
    }

    public getAuthor(): string {
        return this.author;
    }

    public setTitle(title: string): void {
        this.title = title;
    }

    public setAuthor(author: string): void {
        this.author = author;
    }
}

class Library {
    private books: Book[] = [];

    public addBook(book: Book): void {
        this.books.push(book);
    }

    public showBooks(): void {
        if (this.books.length === 0) {
            console.log("khong co sach");
        } else {
            console.log("Danh sach sach trong thu vien:");
            this.books.forEach((book, index) => {
                console.log(`${index + 1}. [ID: ${book.getId()}] ${book.getTitle()} - ${book.getAuthor()}`);
            });
        }
    }

    public updateBookById(id: number, newTitle: string, newAuthor: string): void {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.setTitle(newTitle);
            book.setAuthor(newAuthor);
            console.log(`Sach co ID ${id} da duoc cap nhat.`);
        } else {
            console.log(`Khong tim thay sach co ID ${id}.`);
        }
    }
}

const book1 = new Book(1, "Lap trinh C co ban", "Ngo Van Quy");
const book2 = new Book(2, "React JS", "Nguyen Quang An");
const book3 = new Book(3, "Nhap mon Scratch", "Lam Tung Duong");
const book4 = new Book(4, "DSA", "Luong Quoc Tuan");
const book5 = new Book(5, "Frontend co ban", "Pham Tuan Binh");

const library = new Library();

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);

console.log("Danh sach ban dau:");
library.showBooks();

library.updateBookById(3, "Eng", "Luong Minh Chau");

console.log("\nDanh sach sau khi cap nhat:");
library.showBooks();
