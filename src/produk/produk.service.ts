import { Injectable } from '@nestjs/common';

@Injectable()
export class ProdukService {
  // Ceritanya ini data dari database
  private produk = [
    { id: 1, nama: 'Laptop Gaming', harga: 15000000 },
    { id: 2, nama: 'Mouse Wireless', harga: 300000 },
  ];

  // Fungsi buat ngambil semua data produk
  findAll() {
    return this.produk;
  }
}
