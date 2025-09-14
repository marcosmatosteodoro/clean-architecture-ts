import { CreateProductDTO } from '@/adapters/dtos/create-product-dto';
import { UpdateProductDTO } from '@/adapters/dtos/update-product-dto';

export class ProductValidator {
  // TODO: Criar um static validator para cada usecase e criar uma interface base
  static validateCreate(input: CreateProductDTO): string[] {
    const errors: string[] = [];

    if (
      !input.name ||
      typeof input.name !== 'string' ||
      input.name.trim() === ''
    ) {
      errors.push('Nome do produto é obrigatório.');
    }
    if (typeof input.price !== 'number' || input.price < 0) {
      errors.push('Preço do produto deve ser um número positivo.');
    }

    return errors;
  }

  static validateUpdate(input: UpdateProductDTO): string[] {
    const errors: string[] = [];

    if (!input.id || typeof input.id !== 'string' || input.id.trim() === '') {
      errors.push('ID do produto é obrigatório.');
    }
    if (
      input.name !== undefined &&
      (typeof input.name !== 'string' || input.name.trim() === '')
    ) {
      errors.push(
        'Nome do produto, se fornecido, deve ser uma string não vazia.'
      );
    }
    if (
      input.price !== undefined &&
      (typeof input.price !== 'number' || input.price < 0)
    ) {
      errors.push(
        'Preço do produto, se fornecido, deve ser um número positivo.'
      );
    }
    if (
      input.quantity !== undefined &&
      (typeof input.quantity !== 'number' || input.quantity < 0)
    ) {
      errors.push(
        'Quantidade do produto, se fornecida, deve ser um número positivo.'
      );
    }

    return errors;
  }
}
