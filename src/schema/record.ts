import { JSONSchemaType } from "@webextkits/storage-local";
import {TodoData} from './index';

export type TodoListSchemaType = TodoData[];

export const TodoListSchema : JSONSchemaType<TodoListSchemaType> = {
  type: "array",
  items: {
    type: "object",
    properties: {
      isDone: { type: "boolean"},
      content: { type: "string" },
      id: { type: "number" },
      url: { type: "string" }
    },
    required: ["isDone", "content", "id",'url'],
    additionalProperties: false
  }
};

