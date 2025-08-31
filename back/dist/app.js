import express from "express";
import { ApolloServer } from "@apollo/server";
import { gql } from "graphql-tag";
import { startStandaloneServer } from "@apollo/server/standalone";
// const app = express();
const PORT = 3000;
const users = [
    {
        id: 1,
        firstName: "joe 1",
        lastName: "doe 1",
        age: 1,
        email: "joe@gmail.com",
        password: "123",
        active: true,
    },
    {
        id: 2,
        firstName: "joe 2",
        lastName: "doe 2",
        age: 2,
        email: "joe2@gmail.com",
        password: "1234",
        active: true,
    },
    {
        id: 3,
        firstName: "joe 3",
        lastName: "doe 3",
        age: 3,
        email: "joe3@gmail.com",
        password: "12345",
        active: false,
    },
];
const typeDefs = gql `
  type User {
    id: ID!
    firstName: String!
    lastName: String!
    age: Int!
    email: String!
    password: String!
    active: Boolean
  }

  type Query {
    getUsers: [User]
    getUser(id: ID!): User
  }
`;
const resolvers = {
    Query: {
        getUsers: (_, { id }) => {
            return users;
        },
        getUser: (_, { id }) => {
            return users.find((u) => u.id.toString() === id) || null;
        },
    },
};
const server = new ApolloServer({ typeDefs, resolvers });
async function apolloServerStart() {
    const { url } = await startStandaloneServer(server, {
        listen: { port: 4000 },
    });
    console.log(`🚀 Servidor listo en ${url}`);
}
apolloServerStart();
//# sourceMappingURL=app.js.map