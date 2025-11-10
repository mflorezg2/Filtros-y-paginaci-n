/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { BusinessError, BusinessLogicException } from '../shared/errors/business-errors';
import { Repository } from 'typeorm';
import { MuseumEntity } from './museum.entity/museum.entity';

@Injectable()
export class MuseumService {
  constructor(
    @InjectRepository(MuseumEntity)
    private readonly museumRepository: Repository<MuseumEntity>,
  ) {}

  async findAll(): Promise<MuseumEntity[]> {
    return await this.museumRepository.find({relations: ['artworks', 'exhibitions']
    });
  }
  async findOne(id: string): Promise<MuseumEntity> {
    const museum = await this.museumRepository.findOne({where: { id }, relations: ['artworks', 'exhibitions'],});
    if (!museum)
      throw new BusinessLogicException('The museum with the given id was not found', BusinessError.NOT_FOUND);
    return museum;
  }

  async create(museum: MuseumEntity): Promise<MuseumEntity> {
    return await this.museumRepository.save(museum);
  }

  async update(id: string, museum: MuseumEntity): Promise<MuseumEntity> {
    const persistedMuseum = await this.museumRepository.findOne({where: { id },});
    if (!persistedMuseum)
      throw new BusinessLogicException("The museum with the given id was not found", BusinessError.NOT_FOUND);

    return await this.museumRepository.save({ ...persistedMuseum, ...museum });
   }

  async delete(id: string) {
       const museum = await this.museumRepository.findOne({where:{id}});
       if (!museum)
         throw new BusinessLogicException("The museum with the given id was not found", BusinessError.NOT_FOUND);
    
       await this.museumRepository.remove(museum);
   }
  
  async filterByFoundedBefore(page?:number, limit?:number, foundedBefore?: number, city?: string, name?:string): 
  Promise<{ data: MuseumEntity[]; meta: { total: number; page: number; limit: number; totalPages: number } }>{
    const museums = await this.museumRepository.find({relations: ['artworks', 'exhibitions']});

    const museumsFilteredByName = name ? museums.filter(museums => museums.name === name) : museums;
    const museumsFilteredByCity = city ? museumsFilteredByName.filter(museums => museums.city === city) : museumsFilteredByName;
    const museumsFilteredByFoundedBefore = foundedBefore ? museumsFilteredByCity.filter(museums => museums.foundedBefore < foundedBefore) : museumsFilteredByCity;
    
    const page2  = Math.max(1, Number(page)  || 1);
    const limit2 = Math.max(1, Number(limit) || 10);

    const total = museumsFilteredByFoundedBefore.length;
    const data = museumsFilteredByFoundedBefore.slice((page2 - 1) * limit2, page2 * limit2);

    return {
      data,
      meta: {
        total,
        page: page2,
        limit: limit2,
        totalPages: Math.max(1, Math.ceil(total / limit2)),
        },
      };
  }
}