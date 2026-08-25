import { defineField, defineType } from "sanity";

export const guideType = defineType({
  name: "guide",
  title: "Guides Détaillés",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Titre du guide",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "content",
      title: "Contenu",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "Études", value: "etudes" },
          { title: "Immigration", value: "immigration" },
          { title: "Canada", value: "canada" },
          { title: "France", value: "france" },
          { title: "Budget", value: "budget" },
        ],
      },
    }),
  ],
  preview: {
    select: { title: "title" },
  },
});
