"use strict";
class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
}
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    showBooks() {
        if (this.books.length === 0) {
            console.log("khong co sach");
        }
        else {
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
