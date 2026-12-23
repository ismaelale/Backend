import { Test, TestingModule } from '@nestjs/testing';
import { CategoriaHerramientaController } from './categoria-herramienta.controller.js';
import { CategoriaHerramientaService } from './categoria-herramienta.service.js';

describe('CategoriaHerramientaController', () => {
  let controller: CategoriaHerramientaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CategoriaHerramientaController],
      providers: [CategoriaHerramientaService],
    }).compile();

    controller = module.get<CategoriaHerramientaController>(CategoriaHerramientaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
