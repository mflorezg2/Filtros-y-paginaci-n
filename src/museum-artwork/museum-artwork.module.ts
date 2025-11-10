// src/museum-artwork/museum-artwork.module.ts
/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { MuseumArtworkService } from './museum-artwork.service';
import { MuseumArtworkController } from './museum-artwork.controller';

import { MuseumEntity } from '../museum/museum.entity/museum.entity';
import { ArtworkEntity } from '../artwork/artwork.entity/artwork.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MuseumEntity, ArtworkEntity])],
  providers: [MuseumArtworkService],         
  controllers: [MuseumArtworkController],
  exports: [MuseumArtworkService],
})
export class MuseumArtworkModule {}     