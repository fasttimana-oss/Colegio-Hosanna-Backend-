import { Test, TestingModule } from '@nestjs/testing';
import { DetallenotaController } from './detallenota.controller';
import { DetallenotaService } from './detallenota.service';

describe('DetallenotaController', () => {
  let controller: DetallenotaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DetallenotaController],
      providers: [DetallenotaService],
    }).compile();

    controller = module.get<DetallenotaController>(DetallenotaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
