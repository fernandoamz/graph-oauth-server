const { GraphQLObjectType, GraphQLSchema, GraphQLString, GraphQLID } = require('graphql');
const UserType = require('./types/user');
const UnitType = require('./types/unit');
const { registerUnit } = require('../controllers/unitController');

const RootQuery = new GraphQLObjectType({
  name: 'RootQueryType',
  fields: {
    // queries futuras
  }
});

const Mutation = new GraphQLObjectType({
  name: 'Mutation',
  fields: {
    registerUnit: {
      type: UnitType,
      args: {
        userId: { type: GraphQLID },
        plateNumber: { type: GraphQLString },
        model: { type: GraphQLString }
      },
      resolve(parent, args) {
        return registerUnit(args);
      }
    }
  }
});

module.exports = new GraphQLSchema({
  query: RootQuery,
  mutation: Mutation
});
