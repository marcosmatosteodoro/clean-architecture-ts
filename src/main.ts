import { PrismaProductRepository } from '@/adapters/repositories/product/prisma-product-repository';
import { prisma } from '@/infra/prisma/client';
import { CreateProductUseCase } from '@/usecases/product/create-product-usecase';
import { ListProductsUsecase } from '@/usecases/product/list-products-usecase';
import { GetProductUseCase } from '@/usecases/product/get-product-usecase';
import { DeleteProductUsecase } from '@/usecases/product/delete-product-usecase';
import { UpdateProductUsecase } from '@/usecases/product/update-product-usecase';
import { CreateProductExpressRoute } from '@/infra/api/express/routes/product/create-product-express-route';
import { ListProductsExpressRoute } from '@/infra/api/express/routes/product/list-products-express-route';
import { GetProductExpressRoute } from '@/infra/api/express/routes/product/get-product-express-route';
import { UpdateProductExpressRoute } from '@/infra/api/express/routes/product/update-product-express-route';
import { DeleteProductExpressRoute } from '@/infra/api/express/routes/product/delete-product-express-route';
import { ApiExpress } from '@/infra/api/express/api.express';

function main() {
  const productRepository = PrismaProductRepository.create(prisma);

  const createProductUseCase = CreateProductUseCase.create(productRepository);
  const listProductUseCase = ListProductsUsecase.create(productRepository);
  const getProductUseCase = GetProductUseCase.create(productRepository);
  const updateProductUseCase = UpdateProductUsecase.create(productRepository);
  const deleteProductUseCase = DeleteProductUsecase.create(productRepository);

  const createRoute = CreateProductExpressRoute.create(createProductUseCase);
  const listRoute = ListProductsExpressRoute.create(listProductUseCase);
  const getRoute = GetProductExpressRoute.create(getProductUseCase);
  const updateRoute = UpdateProductExpressRoute.create(updateProductUseCase);
  const deleteRoute = DeleteProductExpressRoute.create(deleteProductUseCase);

  const port = 3000;
  const api = ApiExpress.create([
    createRoute,
    listRoute,
    getRoute,
    updateRoute,
    deleteRoute,
  ]);
  api.start(port);
}

main();
