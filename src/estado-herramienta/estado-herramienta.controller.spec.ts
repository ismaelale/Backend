import { Test, TestingModule } from '@nestjs/testing';
import { EstadoHerramientaController } from './estado-herramienta.controller.js';
import { EstadoHerramientaService } from './estado-herramienta.service.js';

describe('EstadoHerramientaController', () => {
  let controller: EstadoHerramientaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EstadoHerramientaController],
      providers: [EstadoHerramientaService],
    }).compile();

    controller = module.get<EstadoHerramientaController>(EstadoHerramientaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
