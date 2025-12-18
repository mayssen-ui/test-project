import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { ObjectId } from 'mongodb';
import { Employee } from './employee.entity';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Injectable()
export class EmployeeService {
  constructor(
    @InjectRepository(Employee)
    private readonly employeeRepo: MongoRepository<Employee>,
  ) {}

  private validateDates(startTime: Date, endTime: Date) {
    if (!startTime || !endTime) return;
    if (startTime >= endTime) {
      throw new BadRequestException('startTime must be before endTime');
    }
  }

  async create(dto: CreateEmployeeDto): Promise<Employee> {
    const start = new Date(dto.startTime);
    const end = new Date(dto.endTime);

    this.validateDates(start, end);

    const employee = this.employeeRepo.create({
      startTime: start,
      endTime: end,
      hourlyRate: dto.hourlyRate,
    });

    return this.employeeRepo.save(employee);
  }


  async findOne(id: string): Promise<Employee> {
    let objectId: ObjectId;
    try {
      objectId = new ObjectId(id);
    } catch {
      throw new BadRequestException('Invalid ObjectId');
    }

    const employee = await this.employeeRepo.findOneBy({ id: objectId });
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }
    return employee;
  }


  async findAll(): Promise<Employee[]> {
    return this.employeeRepo.find();
  }


  async update(id: string, dto: UpdateEmployeeDto): Promise<Employee> {
    const employee = await this.findOne(id);

    if (dto.startTime) employee.startTime = new Date(dto.startTime);
    if (dto.endTime) employee.endTime = new Date(dto.endTime);
    if (dto.hourlyRate !== undefined) employee.hourlyRate = dto.hourlyRate;

    this.validateDates(employee.startTime, employee.endTime);

    return this.employeeRepo.save(employee);
  }


  async remove(id: string): Promise<void> {
    const employee = await this.findOne(id);
    await this.employeeRepo.remove(employee);
  }


  calculateWorkedHours(employee: Employee): number {
    if (!employee.startTime || !employee.endTime) {
      throw new BadRequestException('startTime and endTime must be defined');
    }
    const diffMs = employee.endTime.getTime() - employee.startTime.getTime();
    const hours = diffMs / (1000 * 60 * 60);
    return hours;
  }


  calculateSalary(employee: Employee): number {
    const hours = this.calculateWorkedHours(employee);
    return hours * employee.hourlyRate;
  }

  
  calculateTax(employee: Employee): number {
    const salary = this.calculateSalary(employee);
    return salary * 0.09;
  }

  async getWorkedHoursById(id: string): Promise<number> {
    const employee = await this.findOne(id);
    return this.calculateWorkedHours(employee);
  }

  async getSalaryById(id: string): Promise<number> {
    const employee = await this.findOne(id);
    return this.calculateSalary(employee);
  }

  async getTaxById(id: string): Promise<number> {
    const employee = await this.findOne(id);
    return this.calculateTax(employee);
  }
}


