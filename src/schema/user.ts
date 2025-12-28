import { JSONSchemaType } from "@webextkits/storage-local";

export type UserSchemaType = {
  name: string;
  age: number;
};

export const UserSchema: JSONSchemaType<UserSchemaType> = {
  type: "object",
  properties: {
    name: {
      type: "string",
      default: "Alice",
    },
    age: {
      type: "number",
      default: 20,
    },
  },
  default: {},
  required: ["name", "age"],
};
