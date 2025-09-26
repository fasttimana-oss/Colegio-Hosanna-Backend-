import { Test, TestingModule } from '@nestjs/testing';
import { DetallenotaService } from './detallenota.service';

describe('DetallenotaService', () => {
  let service: DetallenotaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DetallenotaService],
    }).compile();

    service = module.get<DetallenotaService>(DetallenotaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
