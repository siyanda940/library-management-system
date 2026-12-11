
import { Test, TestingModule } from '@nestjs/testing';
import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { PrismaService } from '../prisma/prisma.service';

describe('BookingsService', () => {
  let service: BookingsService;

  let prisma: {
    space: {
      findUnique: jest.Mock;
    };
    booking: {
      findFirst: jest.Mock;
      create: jest.Mock;
    };
  };

  const userId = 'user-1';

  const dto = {
    spaceId: 'space-1',
    startAt: '2026-12-15T10:00:00.000Z',
    endAt: '2026-12-15T11:00:00.000Z',
  };

  beforeEach(async () => {
    prisma = {
      space: {
        findUnique: jest.fn(),
      },
      booking: {
        findFirst: jest.fn(),
        create: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BookingsService,
        {
          provide: PrismaService,
          useValue: prisma,
        },
      ],
    }).compile();

    service = module.get<BookingsService>(BookingsService);
  });

  it('should create a booking when the space is available', async () => {
    const space = { id: 'space-1', isActive: true };
    const booking = { id: 'booking-1', ...dto };

    prisma.space.findUnique.mockResolvedValue(space);
    prisma.booking.findFirst.mockResolvedValue(null);
    prisma.booking.create.mockResolvedValue(booking);

    await expect(service.create(userId, dto)).resolves.toEqual(booking);

    expect(prisma.booking.create).toHaveBeenCalled();
  });

  it('should reject a booking when the end time is before the start time', async () => {
    const invalidDto = {
      ...dto,
      endAt: '2026-12-15T09:00:00.000Z',
    };

    await expect(
      service.create(userId, invalidDto),
    ).rejects.toThrow(BadRequestException);

    expect(prisma.space.findUnique).not.toHaveBeenCalled();
  });

  it('should reject an invalid date', async () => {
    const invalidDto = {
      ...dto,
      startAt: 'not-a-date',
    };

    await expect(
      service.create(userId, invalidDto),
    ).rejects.toThrow(BadRequestException);
  });

  it('should reject a booking when the space does not exist', async () => {
    prisma.space.findUnique.mockResolvedValue(null);

    await expect(
      service.create(userId, dto),
    ).rejects.toThrow(NotFoundException);

    expect(prisma.booking.create).not.toHaveBeenCalled();
  });

  it('should reject a booking when the space is inactive', async () => {
    prisma.space.findUnique.mockResolvedValue({
      id: 'space-1',
      isActive: false,
    });

    await expect(
      service.create(userId, dto),
    ).rejects.toThrow(NotFoundException);

    expect(prisma.booking.create).not.toHaveBeenCalled();
  });

  it('should reject overlapping bookings', async () => {
    prisma.space.findUnique.mockResolvedValue({
      id: 'space-1',
      isActive: true,
    });

    prisma.booking.findFirst.mockResolvedValue({
      id: 'existing-booking',
    });

    await expect(
      service.create(userId, dto),
    ).rejects.toThrow(ConflictException);

    expect(prisma.booking.create).not.toHaveBeenCalled();
  });

  it('should allow a booking when no conflicting booking exists', async () => {
    prisma.space.findUnique.mockResolvedValue({
      id: 'space-1',
      isActive: true,
    });

    prisma.booking.findFirst.mockResolvedValue(null);
    prisma.booking.create.mockResolvedValue({ id: 'booking-2' });

    await expect(
      service.create(userId, dto),
    ).resolves.toEqual({ id: 'booking-2' });
  });
});
