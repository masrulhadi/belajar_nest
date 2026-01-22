import { Controller, Get } from '@nestjs/common';
import { ProdukService } from './produk.service';

@Controller('produk') // Ini bakal jadi URL: localhost:3000/produk
export class ProdukController {
  // 1. Dependency Injection: Panggil kokinya (Service)
  constructor(private readonly produkService: ProdukService) {}

  // 2. Bikin pintu masuk buat request GET
  @Get()
  getAllProduk() {
    // 3. Suruh koki buat ngambil data
    return this.produkService.findAll();
  }
}