import { Request, Response } from 'express';
import { HttpMethod, Route } from '@/infra/api/express/routes/routes';
import { ListProductsUsecase } from '@/usecases/product/list-products-usecase';
import { ListProductsResponseDTO } from '@/adapters/dtos/list-products-response-dto';

export class ListProductsExpressRoute implements Route {
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly listProductsService: ListProductsUsecase
  ) {}

  public static create(listProductsService: ListProductsUsecase) {
    return new ListProductsExpressRoute(
      '/products',
      HttpMethod.GET,
      listProductsService
    );
  }

  public getHandler(): (request: Request, response: Response) => Promise<void> {
    return async (request: Request, response: Response): Promise<void> => {
      const output: ListProductsResponseDTO =
        await this.listProductsService.execute();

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

  private present(input: ListProductsResponseDTO): ListProductsResponseDTO {
    const response: ListProductsResponseDTO = {
      products: input.products.map(product => ({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: product.quantity,
      })),
    };

    return response;
  }
}
