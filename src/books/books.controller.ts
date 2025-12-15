import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Query,
  Delete,
} from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDTO } from './dto/create-book.dto';
import { Book } from './interfaces/book.interface';

@Controller('books')
export class BooksController {
  constructor(private booksService: BooksService) {}

  @Get()
  async getBooks(): Promise<Book[]> {
    return this.booksService.getBooks();
  }

  @Get(':bookID')
  async getBook(@Param('bookID') bookID: number): Promise<Book> {
    return this.booksService.getBook(bookID);
  }

  @Post()
  async addBook(@Body() createBookDTO: CreateBookDTO): Promise<Book[]> {
    return this.booksService.addBook(createBookDTO);
  }

  @Delete()
  async deleteBook(@Query('bookID') bookID: number): Promise<Book[]> {
    return this.booksService.deleteBook(bookID);
  }
}
