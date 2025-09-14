import { Request, Response } from 'express';
import { HttpMethod, Route } from '@/adapters/routes/routes';
import { UpdateProductUsecase } from '@/usecases/product/update-product-usecase';
import { UpdateProductDTO } from '@/adapters/dtos/update-product-dto';
import { ProductResponseDTO } from '@/adapters/dtos/product-response-dto';

export class UpdateProductExpressRoute implements Route {
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly updateProductService: UpdateProductUsecase
  ) {}

  public static create(updateProductService: UpdateProductUsecase) {
    return new UpdateProductExpressRoute(
      '/products/:id',
      HttpMethod.PUT,
      updateProductService
    );
  }

  public getHandler(): (request: Request, response: Response) => Promise<void> {
    return async (request: Request, response: Response): Promise<void> => {
      const { id } = request.params;
      const { name, price, quantity } = request.body;

      const input: UpdateProductDTO = {
        id,
        name,
        price,
        quantity,
      };

      const output: ProductResponseDTO | null =
        await this.updateProductService.execute(input);

      if (!output) {
        response
          .status(404)
          .json({ message: request.t('product.not_found') })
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
