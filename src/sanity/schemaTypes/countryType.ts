import { defineField, defineType } from "sanity";

export const countryType = defineType({
  name: "country",
  title: "Pays",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Nom du pays",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "overview",
      title: "Résumé du contexte",
      type: "text",
    }),
    defineField({
      name: "options",
      title: "Types d'options",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "Études", value: "etudes" },
          { title: "Immigration", value: "immigration" },
          { title: "Volontariat", value: "volontariat" },
        ],
      },
    }),
    defineField({
      name: "officialLinks",
      title: "Liens officiels",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "title", title: "Titre", type: "string" },
            { name: "url", title: "URL", type: "url" },
          ],
        },
      ],
    }),
    defineField({
      name: "livingCost",
      title: "Coût de vie moyen par mois",
      type: "number",
    }),
    defineField({
      name: "tuitionFees",
      title: "Frais de scolarité moyens",
      type: "number",
    }),
    defineField({
      name: "language",
      title: "Langue(s) requise(s)",
      type: "string",
    }),
  ],
  preview: {
    select: { title: "name" },
  },
});
