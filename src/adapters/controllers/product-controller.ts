import { Request, Response } from 'express';
import { CreateProductDTO } from '@/adapters/dtos/create-product-dto';
import { UpdateProductDTO } from '@/adapters/dtos/update-product-dto';
import { IdRequestDto } from '@/shared/adapters/dtos/id-request';
import { ProductValidator } from '@/adapters/validators/product-validator';
import { CreateProductUseCase } from '@/usecases/product/create-product-usecase';
import { GetProductUseCase } from '@/usecases/product/get-product-usecase';
import { UpdateProductUsecase } from '@/usecases/product/update-product-usecase';
import { DeleteProductUsecase } from '@/usecases/product/delete-product-usecase';
import { ListProductsUsecase } from '@/usecases/product/list-products-usecase';

export class ProductController {
  // TODO dividir em um controller para cada ação (CRUD)
  private constructor(
    private readonly createProductUsecase: CreateProductUseCase,
    private readonly getProductUseCase: GetProductUseCase,
    private readonly updateProductUsecase: UpdateProductUsecase,
    private readonly deleteProductUsecase: DeleteProductUsecase,
    private readonly listProductsUsecase: ListProductsUsecase
  ) {}

  static create(
    createProductUsecase: CreateProductUseCase,
    getProductUseCase: GetProductUseCase,
    updateProductUsecase: UpdateProductUsecase,
    deleteProductUsecase: DeleteProductUsecase,
    listProductsUsecase: ListProductsUsecase
  ) {
    return new ProductController(
      createProductUsecase,
      getProductUseCase,
      updateProductUsecase,
      deleteProductUsecase,
      listProductsUsecase
    );
  }

  async create(req: Request, res: Response) {
    const input: CreateProductDTO = req.body;
    const errors = ProductValidator.validateCreate(input);

    if (errors.length > 0) {
      return res.status(422).json({ errors });
    }

    await this.createProductUsecase.execute(input);
    return res.status(201).json({ message: 'Produto criado com sucesso.' });
  }

  async get(req: Request, res: Response) {
    const { id } = req.params as IdRequestDto;

    const product = await this.getProductUseCase.execute({ id });
    if (!product) {
      return res.status(404).json({ error: 'Produto não encontrado.' });
    }

    return res.status(200).json(product);
  }

  async update(req: Request, res: Response) {
    const input: UpdateProductDTO = { ...req.body, id: req.params.id };
    const errors = ProductValidator.validateUpdate(input);

    if (errors.length > 0) {
      return res.status(422).json({ errors });
    }

    await this.updateProductUsecase.execute(input);
    return res.status(200).json({ message: 'Produto atualizado com sucesso.' });
  }

  async delete(req: Request, res: Response) {
    const { id } = req.params as IdRequestDto;

    await this.deleteProductUsecase.execute({ id });
    return res.status(204).send();
  }

  async list(req: Request, res: Response) {
    const products = await this.listProductsUsecase.execute();
    return res.status(200).json(products);
  }
}
