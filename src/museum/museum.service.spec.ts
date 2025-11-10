/* eslint-disable prettier/prettier */
/*archivo src/museum/museum.service.spec.ts*/

import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TypeOrmTestingConfig } from '../shared/testing-utils/typeorm-testing-config';
import { MuseumEntity } from './museum.entity/museum.entity';
import { MuseumService } from './museum.service';
import { faker } from '@faker-js/faker';

describe('MuseumService', () => {
 let service: MuseumService;
 let repository: Repository<MuseumEntity>;
 let museumsList: MuseumEntity[];

 beforeEach(async () => {
   const module: TestingModule = await Test.createTestingModule({
     imports: [...TypeOrmTestingConfig()],
     providers: [MuseumService],
   }).compile();

   service = module.get<MuseumService>(MuseumService);
   repository = module.get<Repository<MuseumEntity>>(getRepositoryToken(MuseumEntity));
  await seedDatabase();
 });

 const seedDatabase = async () => {
   await repository.clear();
   museumsList = [];
   for(let i = 0; i < 5; i++){
       const museum: MuseumEntity = await repository.save({
       name: faker.company.name(),
       description: faker.lorem.sentence(),
       address: faker.location.streetAddress(),
       city: faker.location.city(),
       image: faker.image.url(),
       foundedBefore: faker.number.int({ min: 2001, max: 2024 }),
       });
       museumsList.push(museum);
   }
 }
  
 it('should be defined', () => {
   expect(service).toBeDefined();
 });

 it('findAll should return all museums', async () => {
   const museums: MuseumEntity[] = await service.findAll();
   expect(museums).not.toBeNull();
   expect(museums).toHaveLength(museumsList.length);
 });

 it('findOne should return a museum by id', async () => {
   const storedMuseum: MuseumEntity = museumsList[0];
   const museum: MuseumEntity = await service.findOne(storedMuseum.id);
   expect(museum).not.toBeNull();
   expect(museum.name).toEqual(storedMuseum.name)
   expect(museum.description).toEqual(storedMuseum.description)
   expect(museum.address).toEqual(storedMuseum.address)
   expect(museum.city).toEqual(storedMuseum.city)
   expect(museum.image).toEqual(storedMuseum.image)
 });

 it('findOne should throw an exception for an invalid museum', async () => {
   await expect(() => service.findOne("0")).rejects.toHaveProperty("message", "The museum with the given id was not found")
 });

 it('create should return a new museum', async () => {
   const museum: MuseumEntity = {
     id: "",
     name: faker.company.name(),
     description: faker.lorem.sentence(),
     address: faker.location.streetAddress(),
     city: faker.location.city(),
     image: faker.image.url(),
     foundedBefore: faker.number.int({ min: 2001, max: 2024 }),
     exhibitions: [],
     artworks: []
   }

   const newMuseum: MuseumEntity = await service.create(museum);
   expect(newMuseum).not.toBeNull();

   const storedMuseum = await repository.findOne({where: {id: newMuseum.id}})
   expect(storedMuseum).not.toBeNull();
   expect(storedMuseum!.name).toEqual(newMuseum.name)
   expect(storedMuseum!.description).toEqual(newMuseum.description)
   expect(storedMuseum!.address).toEqual(newMuseum.address)
   expect(storedMuseum!.city).toEqual(newMuseum.city)
   expect(storedMuseum!.image).toEqual(newMuseum.image)
 });

 it('update should modify a museum', async () => {
   const museum: MuseumEntity = museumsList[0];
   museum.name = "New name";
   museum.address = "New address";
    const updatedMuseum: MuseumEntity = await service.update(museum.id, museum);
   expect(updatedMuseum).not.toBeNull();
    const storedMuseum = await repository.findOne({ where: { id: museum.id } })
   expect(storedMuseum).not.toBeNull();
   expect(storedMuseum!.name).toEqual(museum.name)
   expect(storedMuseum!.address).toEqual(museum.address)
 });

 it('update should throw an exception for an invalid museum', async () => {
   let museum: MuseumEntity = museumsList[0];
   museum = {
     ...museum, name: "New name", address: "New address"
   }
   await expect(() => service.update("0", museum)).rejects.toHaveProperty("message", "The museum with the given id was not found")
 });

 it('delete should remove a museum', async () => {
   const museum: MuseumEntity = museumsList[0];
   await service.delete(museum.id);
    const deletedMuseum = await repository.findOne({ where: { id: museum.id } })
   expect(deletedMuseum).toBeNull();
 });

 it('delete should throw an exception for an invalid museum', async () => {
   const museum: MuseumEntity = museumsList[0];
   await service.delete(museum.id);
   await expect(() => service.delete("0")).rejects.toHaveProperty("message", "The museum with the given id was not found")
 });

/*Pruebas para el método filterByFoundedBefore*/ 
 it('Validar que se usen valores por defecto cuando los parámetros no se envíen. ', async () => {
  const result = await service.filterByFoundedBefore(undefined, undefined);

  expect(result).toBeDefined();
  expect(result.meta.page).toBe(1);  
  expect(result.meta.limit).toBe(10);  
 });

 it('Validar que al poner datos de paginación y limites diferentes a los q estan por defecto se cumplan', async () => {
  
  const result = await service.filterByFoundedBefore(2, 20);

  expect(result).toBeDefined();
  expect(result.meta.page).toBe(2);
  expect(result.meta.limit).toBe(20); 
  });


 it('filterByFoundedBefore debe filtrar por año ', async () => {
    const museum1 = await repository.save({
    name: faker.company.name(),
    description: faker.lorem.sentence(),
    address: faker.location.streetAddress(),
    city: faker.location.city(),
    image: faker.image.url(),
    foundedBefore: 1900,
    });
    museumsList.push(museum1);
    const result = await service.filterByFoundedBefore(undefined, undefined, 1901);

    expect(result.data).toBeDefined();
    expect(result.data.every(m => (m.foundedBefore ?? Infinity) < 1901)).toBe(true);


  });

  it('Filtros por ciudad', async () => {
    const museum1 = await repository.save({
    name: faker.company.name(),
    description: faker.lorem.sentence(),
    address: faker.location.streetAddress(),
    city: 'Bogota',
    image: faker.image.url(),
    foundedBefore: 1900,
    });
    museumsList.push(museum1);

    const museum2 = await repository.save({
    name: faker.company.name(),
    description: faker.lorem.sentence(),
    address: faker.location.streetAddress(),
    city: 'Medellin',
    image: faker.image.url(),
    foundedBefore: 1900,
    });
    museumsList.push(museum2);

    const res = await service.filterByFoundedBefore(undefined, undefined, undefined, 'Bogota');

    expect(res.data.length).toBeGreaterThan(0);
    expect(res.data.every(m => m.city.toLowerCase().includes('bogota'))).toBe(true);
  });

  it('filtros por nombre', async () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const museum1 = await repository.save({
    name: 'Oro',
    description: faker.lorem.sentence(),
    address: faker.location.streetAddress(),
    city: 'Bogota',
    image: faker.image.url(),
    foundedBefore: 1900,
  });
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const museum2 = await repository.save({
    name: 'Pollo',
    description: faker.lorem.sentence(),
    address: faker.location.streetAddress(),
    city: 'Medellin',
    image: faker.image.url(),
    foundedBefore: 2000,
  });
  
  const res = await service.filterByFoundedBefore(undefined, undefined, undefined, undefined, 'Oro');
  expect(res.data.length).toBeGreaterThan(0);
  expect(res.data.every(m => m.name.toLowerCase().includes('oro'))).toBe(true);
});

  it('Filtrado por ciudad, nombre del museo y año, con limites y paginación diferentas a los que aparecen por default', async () => {
 
  await repository.save({ name: 'Museo del Oro 1', description: 'd', address: 'a', city: 'Bogota', image: 'https://img', foundedBefore: 1800 });
  await repository.save({ name: 'Museo del Oro 2', description: 'd', address: 'a', city: 'Bogota', image: 'https://img', foundedBefore: 1840 });
  await repository.save({ name: 'Museo del Oro 3', description: 'd', address: 'a', city: 'Bogota', image: 'https://img', foundedBefore: 1960 }); // no cumple año
  await repository.save({ name: 'Museo Nacional', description: 'd', address: 'a', city: 'Bogota', image: 'https://img', foundedBefore: 1800 }); // no cumple nombre
  await repository.save({ name: 'Museo del Oro', description: 'd', address: 'a', city: 'Medellin', image: 'https://img', foundedBefore: 1800 }); // no cumple ciudad

  const res = await service.filterByFoundedBefore(2, 1, 1888, 'Bogota', 'Oro');

  expect(res.meta.page).toBe(2);
  expect(res.meta.limit).toBe(1);
  expect(res.data.length).toBeLessThanOrEqual(1);
});

})