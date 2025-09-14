import { Request, Response } from 'express';
import { HttpMethod, Route } from '@/infra/api/express/routes/routes';
import { CreateProductUseCase } from '@/usecases/product/create-product-usecase';
import { CreateProductDTO } from '@/adapters/dtos/create-product-dto';
import { ProductResponseDTO } from '@/adapters/dtos/product-response-dto';

export class CreateProductExpressRoute implements Route {
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly createProductService: CreateProductUseCase
  ) {}

  public static create(createProductService: CreateProductUseCase) {
    return new CreateProductExpressRoute(
      '/products',
      HttpMethod.POST,
      createProductService
    );
  }

  public getHandler(): (request: Request, response: Response) => Promise<void> {
    return async (request: Request, response: Response): Promise<void> => {
      const { name, price } = request.body;

      const input: CreateProductDTO = {
        name,
        price,
      };

      const output: ProductResponseDTO =
        await this.createProductService.execute(input);

      const responseBody = this.present(output);

      response.status(201).json(responseBody).send();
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
