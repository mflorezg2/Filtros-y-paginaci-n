-- scripts/seed_museums.sql
BEGIN;

-- (Opcional) limpia la tabla si quieres re-sembrar siempre:
-- TRUNCATE TABLE museum_entity RESTART IDENTITY CASCADE;

INSERT INTO museum_entity ("id","name","description","address","city","image","foundedBefore") VALUES
('11111111-1111-1111-1111-111111111111','Museo del Oro','Colección de orfebrería prehispánica','Cra 6 #15-88','Bogota','https://picsum.photos/seed/oro1/800/600', 1939),
('22222222-2222-2222-2222-222222222222','Museo Nacional de Colombia','Historia y arte de Colombia','Cra 7 #28-66','Bogota','https://picsum.photos/seed/nalcol/800/600', 1823),
('33333333-3333-3333-3333-333333333333','Museo de Antioquia','Arte colombiano y latinoamericano','Cra 52 #52-43','Medellin','https://picsum.photos/seed/antioquia/800/600', 1881),
('44444444-4444-4444-4444-444444444444','Museo Botero','Colección donada por Fernando Botero','Cll 11 #4-41','Bogota','https://picsum.photos/seed/botero/800/600', 2000),
('55555555-5555-5555-5555-555555555555','Museo del Caribe','Patrimonio del Caribe colombiano','Cll 36 #46-66','Barranquilla','https://picsum.photos/seed/caribe/800/600', 2008),
('66666666-6666-6666-6666-666666666666','Museo Naval del Caribe','Historia marítima y naval','Cll San Juan de Dios #3-62','Cartagena','https://picsum.photos/seed/naval/800/600', 1992),
('77777777-7777-7777-7777-777777777777','Museo de Arte Moderno de Medellín','Arte moderno y contemporáneo','Cll 44 #19A-100','Medellin','https://picsum.photos/seed/mamm/800/600', 1978),
('88888888-8888-8888-8888-888888888888','Museo de Arte Moderno de Bogotá','Colecciones modernas y contemporáneas','Cll 24 #6-00','Bogota','https://picsum.photos/seed/mambo/800/600', 1963),
('99999999-9999-9999-9999-999999999999','Museo Arqueológico del Tolima','Piezas precolombinas','Cll 42 #52-47','Ibague','https://picsum.photos/seed/arqueo/800/600', 2003),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa','Museo Tairona','Arqueología tayrona','Cra 1 #22-80','Santa Marta','https://picsum.photos/seed/tairona/800/600', 1980),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb','Museo del Oro Zenú','Orfebrería y cultura zenú','Cra 3 #33-26','Monteria','https://picsum.photos/seed/orozenu/800/600', 1984),
('cccccccc-cccc-cccc-cccc-cccccccccccc','Museo Quimbaya','Patrimonio quimbaya','Av Bolívar #AN-80','Armenia','https://picsum.photos/seed/quimbaya/800/600', 1986),
('dddddddd-dddd-dddd-dddd-dddddddddddd','Museo del Oro Nariño','Tradición orfebre del sur','Cll 18 #25-12','Pasto','https://picsum.photos/seed/oronarino/800/600', 1990),
('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee','Museo de Arte de Caldas','Colecciones de arte','Cra 23 #64-10','Manizales','https://picsum.photos/seed/artecaldas/800/600', 1950),
('ffffffff-ffff-ffff-ffff-ffffffffffff','Museo de Arte de Pereira','Arte regional e internacional','Av 19 #40-20','Pereira','https://picsum.photos/seed/artepereira/800/600', 1980),
('12121212-1212-1212-1212-121212121212','Museo de Arte Contemporáneo','Colección contemporánea','Cl 22 #74-15','Bogota','https://picsum.photos/seed/macbog/800/600', 1966),
('13131313-1313-1313-1313-131313131313','Museo de Arte de Caldas - Sede','Sede alterna de colecciones','Cra 25 #66-70','Manizales','https://picsum.photos/seed/caldas2/800/600', 1975),
('14141414-1414-1414-1414-141414141414','Museo del Oro Zenú - Sede Cartagena','Exhibición regional','Cll 33 #3-26','Cartagena','https://picsum.photos/seed/zenuctg/800/600', 1982),
('15151515-1515-1515-1515-151515151515','Museo de Santander','Historia regional','Cll 36 #20-12','Bucaramanga','https://picsum.photos/seed/santander/800/600', 1940),
('16161616-1616-1616-1616-161616161616','Museo del Oro Quimbaya Popayán','Orfebrería y cultura','Cll 4 #3-33','Popayan','https://picsum.photos/seed/oropopayan/800/600', 1972);

-- Índices para mejorar los filtros por nombre / ciudad / año (columnas camelCase citadas)
CREATE INDEX IF NOT EXISTS idx_museum_city  ON museum_entity ("city");
CREATE INDEX IF NOT EXISTS idx_museum_name  ON museum_entity ("name");
CREATE INDEX IF NOT EXISTS idx_museum_year  ON museum_entity ("foundedBefore");

COMMIT;
