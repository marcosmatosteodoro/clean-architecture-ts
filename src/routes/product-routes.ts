import { Router } from 'express';
import { ProductController } from '@/adapters/controllers/product-controller';
import { PrismaProductRepository } from '@/adapters/repositories/prisma-product-repository';
import { prisma } from '@/infra/prisma/client';
import { CreateProductUseCase } from '@/usecases/product/create-product-usecase';
import { GetProductUseCase } from '@/usecases/product/get-product-usecase';
import { UpdateProductUsecase } from '@/usecases/product/update-product-usecase';
import { DeleteProductUsecase } from '@/usecases/product/delete-product-usecase';
import { ListProductsUsecase } from '@/usecases/product/list-products-usecase';

const productRepository = PrismaProductRepository.create(prisma);

const createProductUseCase = CreateProductUseCase.create(productRepository);
const getProductUseCase = GetProductUseCase.create(productRepository);
const updateProductUsecase = UpdateProductUsecase.create(productRepository);
const deleteProductUsecase = DeleteProductUsecase.create(productRepository);
const listProductsUsecase = ListProductsUsecase.create(productRepository);

const productController = ProductController.create(
  createProductUseCase,
  getProductUseCase,
  updateProductUsecase,
  deleteProductUsecase,
  listProductsUsecase
);

const router = Router();

router.post('/', (req, res) => productController.create(req, res));
router.get('/:id', (req, res) => productController.get(req, res));
router.put('/:id', (req, res) => productController.update(req, res));
router.delete('/:id', (req, res) => productController.delete(req, res));
router.get('/', (req, res) => productController.list(req, res));

export { router as productRoutes };
