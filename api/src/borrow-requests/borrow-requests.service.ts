
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { BorrowStatus } from '@prisma/client';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  private readonly fineRatePerDay = 5;
  private readonly borrowingPeriodDays = 14;

  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateBorrowRequestDto) {
    const books = await this.prisma.book.findMany({
      where: {
        id: { in: dto.bookIds },
      },
      select: { id: true },
    });

    if (books.length !== dto.bookIds.length) {
      throw new BadRequestException(
        'One or more selected books do not exist.',
      );
    }

    const dueDate = new Date();
    dueDate.setDate(
      dueDate.getDate() + this.borrowingPeriodDays,
    );

    return this.prisma.$transaction(
      dto.bookIds.map((bookId) =>
        this.prisma.borrowRequest.create({
          data: {
            userId,
            bookId,
            dueDate,
          },
          include: {
            book: true,
          },
        }),
      ),
    );
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        book: true,
      },
      orderBy: {
        requestedAt: 'desc',
      },
    });
  }

  async updateStatus(id: string, status: BorrowStatus) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!request) {
      throw new NotFoundException('Borrow request not found.');
    }

    if (
      status === BorrowStatus.RETURNED &&
      request.status !== BorrowStatus.BORROWED
    ) {
      throw new BadRequestException(
        'Only borrowed books can be marked as returned.',
      );
    }

    const returnedAt =
      status === BorrowStatus.RETURNED
        ? new Date()
        : undefined;

    const fineAmount =
      returnedAt
        ? calculateFine(
            request.dueDate,
            returnedAt,
            this.fineRatePerDay,
          )
        : undefined;

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status,
        ...(returnedAt && { returnedAt }),
        ...(fineAmount !== undefined && { fineAmount }),
      },
      include: {
        user: true,
        book: true,
      },
    });
  }
}
