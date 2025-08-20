import * as hr from './hr/schema';
import * as publicSchema from './public/schema';

const schema = {
  ...hr,
  ...publicSchema,
};

export type Schema = typeof schema;

export default schema;
