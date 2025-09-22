import { Controller, Get, Query } from '@nestjs/common';
import { UserService } from '../services/user.service';
import { PaginationDto, PaginatedResponseDto } from '../dto/pagination.dto';
import { User } from '../entities/user.entity';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async findAll(
    @Query() paginationDto: PaginationDto,
  ): Promise<PaginatedResponseDto<User>> {
    return this.userService.findAll(paginationDto);
  }
}
