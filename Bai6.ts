class Book {
    private title: string;
    private author: string;

    constructor(title: string, author: string) {
        this.title = title;
        this.author = author;
    }

    public getTitle(): string {
        return this.title;
    }

    public getAuthor(): string {
        return this.author;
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
            console.log("danh sach sach trong thu vien");
            this.books.forEach((book, index) => {
                console.log(`${index + 1}. ${book.getTitle()} - ${book.getAuthor()}`);
            });
        }
    }
}

const book1 = new Book("Lap trinh co ban C", "Ngo Van Quy");
const book2 = new Book("react JS", "Nguyen Quang An");
const book3 = new Book("Nhap mon scratch", "Lam Tung Duong");
const book4 = new Book("DSA", "Luong Quoc Tuan");
const book5 = new Book("frontend co ban", "Pham Tuan Binh");

const library = new Library();

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);

library.showBooks();
