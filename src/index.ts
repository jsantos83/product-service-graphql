import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { typeDefs } from "./infrastructure/graphql/schema";
import { resolvers } from "./infrastructure/graphql/resolvers";
import { AppDataSource } from "./infrastructure/db/data-source";

async function bootstrap() {
  await AppDataSource.initialize();

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  // const { url } = await server.listen(4000);
  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
  });
  console.log(`🚀 Server ready at ${url}`);
}

bootstrap();
