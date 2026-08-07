import { type SchemaTypeDefinition } from "sanity";
import { faqType } from "./faqType";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [faqType],
};
