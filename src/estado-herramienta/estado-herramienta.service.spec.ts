import { Test, TestingModule } from '@nestjs/testing';
import { EstadoHerramientaService } from './estado-herramienta.service.js';

describe('EstadoHerramientaService', () => {
  let service: EstadoHerramientaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EstadoHerramientaService],
    }).compile();

    service = module.get<EstadoHerramientaService>(EstadoHerramientaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
