import { type SchemaTypeDefinition } from "sanity";
import { faqType } from "./faqType";
import { countryType } from "./countryType";
import { programType } from "./programType";
import { guideType } from "./guideType";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [faqType, countryType, programType, guideType],
};
