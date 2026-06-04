import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Patient } from './entities/patient.entity';

@Injectable()
export class PatientsService {
  constructor(
    @InjectRepository(Patient)
    private readonly patientsRepository: Repository<Patient>,
  ) {}

  async findAll(): Promise<Patient[]> {
    return this.patientsRepository.find({ relations: { user: true } });
  }

  async findOne(id: string): Promise<Patient | null> {
    return this.patientsRepository.findOne({
      where: { id },
      relations: { user: true, appointments: true },
    });
  }
}
