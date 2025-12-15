import { Injectable, HttpException } from '@nestjs/common';
import { BOOKS } from '../mocks/books.mock';
import { Book } from './interfaces/book.interface';

@Injectable()
export class BooksService {
  books: Book[] = BOOKS;

  getBooks(): Promise<Book[]> {
    return new Promise((resolve) => {
      resolve(this.books);
    });
  }
  getBook(bookID: number): Promise<Book> {
    const book = this.books.find((book) => book.id === bookID);
    if (!book) throw new HttpException('Book not found', 404);
    return Promise.resolve(book);
  }
  addBook(book: Book): Promise<Book[]> {
    return new Promise((resolve) => {
      this.books.push(book);
      resolve(this.books);
    });
  }
  deleteBook(bookID: number): Promise<Book[]> {
    const id = Number(bookID);
    return new Promise((resolve) => {
      const index = this.books.findIndex((book) => book.id === id);
      if (index === -1) {
        throw new HttpException('Book does not exist!', 404);
      }
      this.books.splice(1, index);
      resolve(this.books);
    });
  }
}
