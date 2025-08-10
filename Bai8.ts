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
            for (let i = 0; i < this.books.length; i++) {
                console.log(
                    (i + 1) + ". [ID: " + this.books[i].getId() + "] " +
                    this.books[i].getTitle() + " - " + this.books[i].getAuthor()
                );
            }
        }
    }

    public searchBookByTitle(keyword: string): void {
        let found = false;
        console.log('Ket qua tim kiem voi tu khoa "' + keyword + '":');
        for (let i = 0; i < this.books.length; i++) {
            if (this.books[i].getTitle().toLowerCase().indexOf(keyword.toLowerCase()) !== -1) {
                console.log(
                    (i + 1) + ". [ID: " + this.books[i].getId() + "] " +
                    this.books[i].getTitle() + " - " + this.books[i].getAuthor()
                );
                found = true;
            }
        }
        if (!found) {
            console.log("Khong tim thay sach");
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

console.log("\nTim kiem sach:");
library.searchBookByTitle("react");
