import { defineField, defineType } from "sanity";

export const post = defineType({
  name: "post",
  title: "Blog post",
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
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      rows: 4,
      description: "Teaser shown on the blog overview page",
      validation: (rule) => rule.required().max(400),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          "Longevity Science",
          "Lifestyle",
          "Treatments",
          "Hormonal Health",
          "Preventive Care",
          "Nutrition",
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "readMinutes",
      title: "Read time (minutes)",
      type: "number",
      initialValue: 5,
      validation: (rule) => rule.required().min(1).max(60),
    }),
    defineField({
      name: "publishedAt",
      title: "Published date",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "body",
      title: "Article body",
      type: "array",
      of: [{ type: "block" }, { type: "image", options: { hotspot: true } }],
      description:
        "Full article content (not yet rendered on the site — reserved for the upcoming article detail page)",
    }),
  ],
  orderings: [
    {
      title: "Newest first",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "category" },
  },
});
