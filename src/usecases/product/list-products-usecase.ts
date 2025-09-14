import { ListProductsResponseDTO } from '@/adapters/dtos/list-products-response-dto';
import { ProductRepository } from '@/adapters/repositories/product/product-repository';
import { Usecase } from '@/usecases/usecase';

export class ListProductsUsecase
  implements Usecase<void, ListProductsResponseDTO>
{
  private constructor(private readonly productRepository: ProductRepository) {}

  static create(productRepository: ProductRepository): ListProductsUsecase {
    return new ListProductsUsecase(productRepository);
  }

  public async execute(): Promise<ListProductsResponseDTO> {
    const products = await this.productRepository.findAll();

    return {
      products: products.map(product => ({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: product.quantity,
      })),
    };
  }
}
