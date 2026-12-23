import { Test, TestingModule } from '@nestjs/testing';
import { CategoriaHerramientaService } from './categoria-herramienta.service.js';

describe('CategoriaHerramientaService', () => {
  let service: CategoriaHerramientaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CategoriaHerramientaService],
    }).compile();

    service = module.get<CategoriaHerramientaService>(CategoriaHerramientaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
