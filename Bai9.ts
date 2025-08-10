class Book {
    private id: number;
    private title: string;
    private author: string;
    private year: number;

    constructor(id: number, title: string, author: string, year: number) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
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

    public getYear(): number {
        return this.year;
    }

    public setTitle(title: string): void {
        this.title = title;
    }

    public setAuthor(author: string): void {
        this.author = author;
    }

    public setYear(year: number): void {
        this.year = year;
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
                    this.books[i].getTitle() + " - " + this.books[i].getAuthor() +
                    " (" + this.books[i].getYear() + ")"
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
                    this.books[i].getTitle() + " - " + this.books[i].getAuthor() +
                    " (" + this.books[i].getYear() + ")"
                );
                found = true;
            }
        }
        if (!found) {
            console.log("Khong tim thay sach");
        }
    }

    public deleteBookById(id: number): void {
        let index = -1;
        for (let i = 0; i < this.books.length; i++) {
            if (this.books[i].getId() === id) {
                index = i;
                break;
            }
        }
        if (index !== -1) {
            this.books.splice(index, 1);
            console.log("Da xoa sach co ID " + id);
        } else {
            console.log("Khong tim thay sach co ID " + id);
        }
    }

    public updateBookById(id: number, newTitle: string, newAuthor: string, newYear: number): void {
        let found = false;
        for (let i = 0; i < this.books.length; i++) {
            if (this.books[i].getId() === id) {
                this.books[i].setTitle(newTitle);
                this.books[i].setAuthor(newAuthor);
                this.books[i].setYear(newYear);
                found = true;
                console.log("Da cap nhat thong tin sach co ID " + id);
                break;
            }
        }
        if (!found) {
            console.log("Khong tim thay sach co ID " + id);
        }
    }
}

const book1 = new Book(1, "Lap trinh C co ban", "Ngo Van Quy", 2020);
const book2 = new Book(2, "React JS", "Nguyen Quang An", 2021);
const book3 = new Book(3, "Nhap mon Scratch", "Lam Tung Duong", 2019);
const book4 = new Book(4, "DSA", "Luong Quoc Tuan", 2022);
const book5 = new Book(5, "Frontend co ban", "Pham Tuan Binh", 2023);

const library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);

library.showBooks();

library.deleteBookById(3);

library.updateBookById(2, "React JS nang cao", "Nguyen Quang An", 2024);

library.showBooks();
