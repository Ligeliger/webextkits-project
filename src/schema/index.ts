import { UserSchemaType, UserSchema } from './user';
import { TodoListSchemaType, TodoListSchema} from "./record";
export type TodoData = {
  id : number,
  isDone : boolean,
  content : string,
  url : string
}
export type SchemaType = {
  user : UserSchemaType,
  todoList : TodoListSchemaType
};

export const schema = {
  user : UserSchema,
  todoList : TodoListSchema
};
//todolist是我用的，其他的是程序原来的，我没有删
