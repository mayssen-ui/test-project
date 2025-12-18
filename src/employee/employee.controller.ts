import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Controller('employees')
export class EmployeeController {
  constructor(private readonly employeeService: EmployeeService) {}

  // 1) Insert Employee
  @Post()
  create(@Body() dto: CreateEmployeeDto) {
    return this.employeeService.create(dto);
  }


  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.employeeService.findOne(id);
  }


  @Get()
  findAll() {
    return this.employeeService.findAll();
  }


  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateEmployeeDto) {
    return this.employeeService.update(id, dto);
  }


  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.employeeService.remove(id);
  }


  @Get(':id/worked-hours')
  getWorkedHours(@Param('id') id: string) {
    return this.employeeService.getWorkedHoursById(id);
  }


  @Get(':id/salary')
  getSalary(@Param('id') id: string) {
    return this.employeeService.getSalaryById(id);
  }


  @Get(':id/tax')
  getTax(@Param('id') id: string) {
    return this.employeeService.getTaxById(id);
  }
}


