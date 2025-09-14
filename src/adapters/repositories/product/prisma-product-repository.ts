import { ProductRepository } from '@/adapters/repositories/product/product-repository';
import { Product } from '@/entities/product';
import { PrismaClient } from '@prisma/client';

export class PrismaProductRepository implements ProductRepository {
  private constructor(private readonly prisma: PrismaClient) {}

  public static create(prisma: PrismaClient) {
    return new PrismaProductRepository(prisma);
  }

  async save(product: Product): Promise<void> {
    await this.prisma.product.create({
      data: {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: product.quantity,
      },
    });
  }

  async findById(id: string): Promise<Product | null> {
    const result = await this.prisma.product.findUnique({
      where: { id },
    });

    if (!result) return null;

    return Product.with({
      id: result.id,
      name: result.name,
      price: result.price,
      quantity: result.quantity,
    });
  }

  async findAll(): Promise<Product[]> {
    const results = await this.prisma.product.findMany();
    return results.map((product: Product) =>
      Product.with({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: product.quantity,
      })
    );
  }

  async update(product: Product): Promise<void> {
    await this.prisma.product.update({
      where: { id: product.id },
      data: {
        name: product.name,
        price: product.price,
        quantity: product.quantity,
      },
    });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.product.delete({
      where: { id },
    });
  }
}
