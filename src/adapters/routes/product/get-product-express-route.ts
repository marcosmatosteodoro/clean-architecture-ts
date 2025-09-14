import { Request, Response } from 'express';
import { HttpMethod, Route } from '@/adapters/routes/routes';
import { GetProductUseCase } from '@/usecases/product/get-product-usecase';
import { ProductResponseDTO } from '@/adapters/dtos/product-response-dto';
import { IdRequestDto } from '@/shared/adapters/dtos/id-request';

export class GetProductExpressRoute implements Route {
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly getProductService: GetProductUseCase
  ) {}

  public static create(getProductService: GetProductUseCase) {
    return new GetProductExpressRoute(
      '/products/:id',
      HttpMethod.GET,
      getProductService
    );
  }

  public getHandler(): (request: Request, response: Response) => Promise<void> {
    return async (request: Request, response: Response): Promise<void> => {
      const { id } = request.params;

      const input: IdRequestDto = { id };

      const output: ProductResponseDTO | null =
        await this.getProductService.execute(input);

      if (!output) {
        response
          .status(404)
          .json({ message: request.t('product_not_found') })
          .send();
        return;
      }

      const responseBody = this.present(output);

      response.status(200).json(responseBody).send();
    };
  }

  public getPath(): string {
    return this.path;
  }

  public getMethod(): HttpMethod {
    return this.method;
  }

  private present(input: ProductResponseDTO): ProductResponseDTO {
    const response = {
      id: input.id,
      name: input.name,
      price: input.price,
      quantity: input.quantity,
    };

    return response;
  }
}
