
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { BooksService } from './../src/books/books.service';
import { PrismaService } from './../src/prisma/prisma.service';

describe('Books API (e2e)', () => {
  let app: INestApplication<App>;

  const mockBooks = [
    {
      id: 'book-1',
      title: 'Things Fall Apart',
      author: 'Chinua Achebe',
      genreId: 'genre-1',
    },
  ];

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test
      .createTestingModule({
        imports: [AppModule],
      })
      .overrideProvider(BooksService)
      .useValue({
        findAll: jest.fn().mockResolvedValue(mockBooks),
      })
      .overrideProvider(PrismaService)
      .useValue({
        $connect: jest.fn(),
        $disconnect: jest.fn(),
      })
      .compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('GET /books should return the book catalogue', async () => {
    await request(app.getHttpServer())
      .get('/books')
      .expect(200)
      .expect(mockBooks);
  });

  afterEach(async () => {
    await app.close();
  });
});
