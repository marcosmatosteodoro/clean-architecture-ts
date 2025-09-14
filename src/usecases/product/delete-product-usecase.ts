import { ProductRepository } from '@/adapters/repositories/product/product-repository';
import { IdRequestDto } from '@/shared/adapters/dtos/id-request';
import { Usecase } from '@/usecases/usecase';

export class DeleteProductUsecase implements Usecase<IdRequestDto, void> {
  private constructor(private readonly productRepository: ProductRepository) {}

  public static create(productRepository: ProductRepository) {
    return new DeleteProductUsecase(productRepository);
  }

  public async execute(input: IdRequestDto): Promise<void> {
    await this.productRepository.delete(input.id);
  }
}
