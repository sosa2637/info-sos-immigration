import { defineField, defineType } from "sanity";

export const programType = defineType({
  name: "program",
  title: "Programmes",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Nom du programme",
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
      name: "country",
      title: "Pays / Province",
      type: "reference",
      to: [{ type: "country" }],
    }),
    defineField({
      name: "requirements",
      title: "Exigences",
      type: "object",
      fields: [
        { name: "diploma", title: "Diplôme requis", type: "string" },
        { name: "language", title: "Niveau de langue", type: "string" },
        { name: "budget", title: "Budget minimum estimé", type: "number" },
      ],
    }),
    defineField({
      name: "pros",
      title: "Avantages",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "cons",
      title: "Limites / Inconvénients",
      type: "array",
      of: [{ type: "string" }],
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
  ],
  preview: {
    select: { title: "name" },
  },
});
