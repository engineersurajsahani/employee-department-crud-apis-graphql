const {ApolloServer}=require('apollo-server-express');
const express = require('express'); // Missing
const db=require('./db');
const typeDefs=require('./graphql/typeDefs');
const resolvers=require('./graphql/resolvers');

async function startServer() {
  const app = express();
  const server=new ApolloServer({typeDefs,resolvers});
  
  await server.start();
  server.applyMiddleware({ app });
  
  const PORT = 4000; 
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

startServer();