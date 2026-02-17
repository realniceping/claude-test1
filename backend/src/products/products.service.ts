import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async findAll(category?: string) {
    const where: any = { isAvailable: true };
    if (category) {
      where.category = category;
    }
    return this.prisma.product.findMany({
      where,
      orderBy: [{ isSignature: 'desc' }, { createdAt: 'asc' }],
    });
  }

  async findAllAdmin() {
    return this.prisma.product.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const product = await this.prisma.product.findUnique({ where: { id } });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async create(data: {
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
    isSignature?: boolean;
  }) {
    return this.prisma.product.create({ data });
  }

  async update(id: number, data: Partial<{
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
    isSignature: boolean;
    isAvailable: boolean;
  }>) {
    await this.findOne(id);
    return this.prisma.product.update({ where: { id }, data });
  }

  async delete(id: number) {
    await this.findOne(id);
    return this.prisma.product.delete({ where: { id } });
  }

  async getCategories() {
    const products = await this.prisma.product.findMany({
      where: { isAvailable: true },
      select: { category: true },
      distinct: ['category'],
    });
    return products.map((p) => p.category);
  }
}
