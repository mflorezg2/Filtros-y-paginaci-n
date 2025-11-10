import { ArtworkEntity } from '../../artwork/artwork.entity/artwork.entity';
import { MuseumEntity } from 'src/museum/museum.entity/museum.entity';
import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  ManyToOne,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { SponsorEntity } from '../../sponsor/sponsor.entity/sponsor.entity';

@Entity()
export class ExhibitionEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column()
  name: string;
  @Column()
  description: string;
  @ManyToOne(() => MuseumEntity, (museum) => museum.exhibitions)
  museum: MuseumEntity;
  @OneToMany(() => ArtworkEntity, (artwork) => artwork.exhibition)
  artworks: ArtworkEntity[];

  @OneToOne(() => SponsorEntity, (sponsor) => sponsor.exhibition)
  @JoinColumn()
  sponsor: SponsorEntity;
}
