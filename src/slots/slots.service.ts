import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Slot } from './entities/slot.entity';

@Injectable()
export class SlotsService {
  constructor(
    @InjectRepository(Slot)
    private readonly slotsRepository: Repository<Slot>,
  ) {}

  async findAll(): Promise<Slot[]> {
    return this.slotsRepository.find({ relations: { doctor: true } });
  }

  async findAvailableByDoctor(doctorId: string): Promise<Slot[]> {
    return this.slotsRepository.find({
      where: { doctor: { id: doctorId }, isAvailable: true },
      relations: { doctor: true },
    });
  }

  async findOne(id: string): Promise<Slot | null> {
    return this.slotsRepository.findOne({
      where: { id },
      relations: { doctor: true, appointment: true },
    });
  }
}
