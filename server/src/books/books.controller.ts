import { Body, Controller, Get, Post } from '@nestjs/common';
import { BooksService } from './books.service.js';

@Controller('books')
export class BooksController {
  constructor(private readonly books: BooksService) {}

  @Get()
  findAll() {
    return this.books.findAll();
  }

  @Post()
  create(@Body('title') title: string) {
    return this.books.create(title);
  }
}
