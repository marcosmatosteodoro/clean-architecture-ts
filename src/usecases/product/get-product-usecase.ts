import { ProductResponseDTO } from '@/adapters/dtos/product-response-dto';
import { ProductRepository } from '@/adapters/repositories/product/product-repository';
import { IdRequestDto } from '@/shared/adapters/dtos/id-request';
import { Usecase } from '@/usecases/usecase';

export class GetProductUseCase
  implements Usecase<IdRequestDto, ProductResponseDTO | null>
{
  private constructor(private readonly productRepository: ProductRepository) {}

  public static create(productRepository: ProductRepository) {
    return new GetProductUseCase(productRepository);
  }

  public async execute(
    input: IdRequestDto
  ): Promise<ProductResponseDTO | null> {
    const product = await this.productRepository.findById(input.id);

    if (!product) {
      return null;
    }

    return {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: product.quantity,
    };
  }
}
