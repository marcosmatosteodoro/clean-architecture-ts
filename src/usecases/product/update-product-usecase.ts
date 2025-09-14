import { ProductResponseDTO } from '@/adapters/dtos/product-response-dto';
import { UpdateProductDTO } from '@/adapters/dtos/update-product-dto';
import { ProductRepository } from '@/adapters/repositories/product/product-repository';
import { Usecase } from '@/usecases/usecase';

export class UpdateProductUsecase
  implements Usecase<UpdateProductDTO, ProductResponseDTO | null>
{
  private constructor(private readonly productRepository: ProductRepository) {}

  public static create(productRepository: ProductRepository) {
    return new UpdateProductUsecase(productRepository);
  }

  public async execute(
    input: UpdateProductDTO
  ): Promise<ProductResponseDTO | null> {
    const product = await this.productRepository.findById(input.id);

    if (!product) {
      return null;
    }

    if (input.name !== undefined) product.updateName(input.name);
    if (input.price !== undefined) product.updatePrice(input.price);
    if (input.quantity !== undefined) product.updateQuantity(input.quantity);

    await this.productRepository.update(product);

    return {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: product.quantity,
    };
  }
}
