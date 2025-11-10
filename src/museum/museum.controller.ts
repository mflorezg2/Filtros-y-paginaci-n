/* eslint-disable prettier/prettier */
import { BusinessErrorsInterceptor } from '../shared/interceptors/business-errors/business-errors.interceptor';
import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, UseInterceptors, Query } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { MuseumDto } from './museum.dto';
import { MuseumEntity } from './museum.entity/museum.entity';
import { MuseumService } from './museum.service';

@Controller('museums')
@UseInterceptors(BusinessErrorsInterceptor)
export class MuseumController {
    constructor(private readonly museumService: MuseumService) {}

  @Get()
  async findAll(@Query('city') city?: string, @Query('foundedBefore') foundedBefore?: string, @Query('name') name?: string, 
    @Query('page') page?: string,@Query('limit') limit?: string,) {
    return await this.museumService.filterByFoundedBefore( page ? Number(page) : undefined,
    limit ? Number(limit) : undefined, foundedBefore ? Number(foundedBefore) : undefined, city, name);
  }

  @Get(':museumId')
  async findOne(@Param('museumId') museumId: string) {
    return await this.museumService.findOne(museumId);
  }

  @Post()
  async create(@Body() museumDto: MuseumDto) {
    const museum: MuseumEntity = plainToInstance(MuseumEntity, museumDto);
    return await this.museumService.create(museum);
  }

  @Put(':museumId')
  async update(@Param('museumId') museumId: string, @Body() museumDto: MuseumDto) {
    const museum: MuseumEntity = plainToInstance(MuseumEntity, museumDto);
    return await this.museumService.update(museumId, museum);
  }

  @Delete(':museumId')
  @HttpCode(204)
  async delete(@Param('museumId') museumId: string) {
    return await this.museumService.delete(museumId);
  }


}