import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class BooksService {
  private readonly books: { id: number; title: string }[] = [];

  findAll() {
    return this.books;
  }

  create(title: string) {
    if (typeof title !== 'string' || title.trim().length === 0) {
      throw new BadRequestException();
    }
    const book = { id: this.books.length + 1, title: title.trim() };
    this.books.push(book);
    return book;
  }
}
