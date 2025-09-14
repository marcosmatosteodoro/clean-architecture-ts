import { CreateProductDTO } from '@/adapters/dtos/create-product-dto';
import { ProductResponseDTO } from '@/adapters/dtos/product-response-dto';
import { ProductRepository } from '@/adapters/repositories/product/product-repository';
import { Product } from '@/entities/product';
import { Usecase } from '@/usecases/usecase';

export class CreateProductUseCase
  implements Usecase<CreateProductDTO, ProductResponseDTO>
{
  private constructor(private readonly productRepository: ProductRepository) {}

  public static create(productRepository: ProductRepository) {
    return new CreateProductUseCase(productRepository);
  }

  public async execute({
    name,
    price,
  }: CreateProductDTO): Promise<ProductResponseDTO> {
    const product = Product.create(name, price);

    await this.productRepository.save(product);

    return {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: product.quantity,
    };
  }
}
