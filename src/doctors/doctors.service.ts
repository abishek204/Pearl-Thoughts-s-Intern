import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Doctor } from './entities/doctor.entity';

@Injectable()
export class DoctorsService {
  constructor(
    @InjectRepository(Doctor)
    private readonly doctorsRepository: Repository<Doctor>,
  ) {}

  async findAll(): Promise<Doctor[]> {
    return this.doctorsRepository.find({ relations: { slots: true } });
  }

  async findOne(id: string): Promise<Doctor | null> {
    return this.doctorsRepository.findOne({
      where: { id },
      relations: { slots: true, user: true },
    });
  }

  async findBySpecialization(specialization: string): Promise<Doctor[]> {
    return this.doctorsRepository.find({ where: { specialization } });
  }
}
