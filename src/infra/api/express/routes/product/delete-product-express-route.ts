import { Request, Response } from 'express';
import { HttpMethod, Route } from '@/infra/api/express/routes/routes';
import { DeleteProductUsecase } from '@/usecases/product/delete-product-usecase';

export class DeleteProductExpressRoute implements Route {
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly deleteProductService: DeleteProductUsecase
  ) {}

  public static create(deleteProductService: DeleteProductUsecase) {
    return new DeleteProductExpressRoute(
      '/products/:id',
      HttpMethod.DELETE,
      deleteProductService
    );
  }

  public getHandler(): (request: Request, response: Response) => Promise<void> {
    return async (request: Request, response: Response): Promise<void> => {
      // TODO retornar alguma coisa
      // const { id } = request.params;

      // const input: IdRequestDto = { id };

      // const output: ProductResponseDTO | null =
      //   await this.deleteProductService.execute(input);

      // if (!output) {
      //   response.status(404).json({ message: 'Product not found' }).send();
      //   return;
      // }

      response.status(200).json().send();
    };
  }

  public getPath(): string {
    return this.path;
  }

  public getMethod(): HttpMethod {
    return this.method;
  }
}
