import { defineField, defineType } from "sanity";

export const program = defineType({
  name: "program",
  title: "Program",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug (URL)",
      type: "slug",
      options: { source: "title", maxLength: 60 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "icon",
      title: "Icon",
      type: "string",
      description: "Icon shown on the program card",
      options: {
        list: [
          { title: "Activity (pulse)", value: "activity" },
          { title: "Trending up", value: "trending-up" },
          { title: "Droplets", value: "droplets" },
          { title: "Heart", value: "heart" },
          { title: "Sparkles", value: "sparkles" },
          { title: "Brain", value: "brain" },
          { title: "Leaf", value: "leaf" },
          { title: "Shield", value: "shield" },
          { title: "Zap (energy)", value: "zap" },
        ],
      },
      initialValue: "activity",
    }),
    defineField({
      name: "short",
      title: "Card description",
      type: "text",
      rows: 3,
      description: "Short text shown on the Programs overview page",
      validation: (rule) => rule.required().max(300),
    }),
    defineField({
      name: "subtitle",
      title: "Subtitle",
      type: "string",
      description: "Small heading above the title on the detail page",
    }),
    defineField({
      name: "description",
      title: "Full description",
      type: "text",
      rows: 5,
    }),
    defineField({
      name: "benefits",
      title: "Key benefits",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "includes",
      title: "What's included",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "whoIsItFor",
      title: "Who is this for?",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "duration",
      title: "Duration",
      type: "string",
    }),
    defineField({
      name: "sortOrder",
      title: "Sort order",
      type: "number",
      description: "Lower numbers appear first",
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: "Sort order",
      name: "sortOrderAsc",
      by: [{ field: "sortOrder", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "short" },
  },
});
