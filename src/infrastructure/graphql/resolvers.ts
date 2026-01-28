import { CreateProductService } from "../../application/product/CreateProductService";
import { GetProductsService } from "../../application/product/GetProductsService";
import { UpdateProductService } from "../../application/product/UpdateProductService";
import { DeleteProductService } from "../../application/product/DeleteProductService";
import { ProductTypeormRepository } from "../repositories/product.typeorm.repository";

const repository = new ProductTypeormRepository();

export const resolvers = {
  Query: {
    products: (_: any, { limit, offset }: any) => new GetProductsService(repository).execute(limit, offset),
  },

  Mutation: {
    createProduct: (_: any, { input }: any) =>
      new CreateProductService(repository).execute(input),

    updateProduct: (_: any, { id, input }: any) =>
      new UpdateProductService(repository).execute(Number(id), input),

    deleteProduct: async (_: any, { id }: any) => {
      await new DeleteProductService(repository).execute(Number(id));
      return true;
    },
  },
};
