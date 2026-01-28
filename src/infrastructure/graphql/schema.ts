import { gql } from "graphql-tag";

export const typeDefs = gql`
  type Product {
    id: ID!
    name: String!
    description: String
    price: Float!
  }

  input CreateProductInput {
    name: String!
    description: String
    price: Float!
  }

  input UpdateProductInput {
    name: String
    description: String
    price: Float
  }

  type Query {
    products(limit: Int, offset: Int): ProductListResult!
  }

  type Mutation {
    createProduct(input: CreateProductInput!): Product!
    updateProduct(id: ID!, input: UpdateProductInput!): Product!
    deleteProduct(id: ID!): Boolean!
  }

  type ProductListResult {
    data: [Product!]!
    total: Int!
  }
`;
