import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const blogCollection = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      hero: image().optional(),
    }),
});

const writingCollection = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./content/writing" }),
  schema: () =>
    z.object({
      title: z.string(),
    }),
});

const artifactsCollection = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./content/artifacts" }),
  schema: () =>
    z.object({
      title: z.string(),
      description: z.string(),
      url: z.string().optional(),
    }),
});

const chessGamesCollection = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./content/chess" }),
  schema: () =>
    z.object({
      white: z
        .string()
        .refine(
          (name) =>
            /^[A-ZÀ-ÖØ-Ý][a-zà-öø-ÿA-ZÀ-ÖØ-Ý'-]+ [A-ZÀ-ÖØ-Ý][a-zà-öø-ÿA-ZÀ-ÖØ-Ý'-]+$/.test(
              name,
            ),
          {
            message:
              "White player's name must be two words with capitalized first letters.",
          },
        )
        .optional(),
      black: z
        .string()
        .refine(
          (name) =>
            /^[A-ZÀ-ÖØ-Ý][a-zà-öø-ÿA-ZÀ-ÖØ-Ý'-]+ [A-ZÀ-ÖØ-Ý][a-zà-öø-ÿA-ZÀ-ÖØ-Ý'-]+$/.test(
              name,
            ),
          {
            message:
              "Black player's name must be two words with capitalized first letters.",
          },
        )
        .optional(),
      tournament: z.string().refine((val) => !val.includes("/"), {
        message: "Tournament name cannot contain slashes",
      }),
      result: z.enum(["1-0", "0-1", "1/2-1/2"]),
      whiteElo: z
        .number()
        .optional()
        .refine((elo) => elo == null || (elo >= 0 && elo <= 3000), {
          message: "White ELO must be between 0 and 3000.",
        }),
      blackElo: z
        .number()
        .optional()
        .refine((elo) => elo == null || (elo >= 0 && elo <= 3000), {
          message: "Black ELO must be between 0 and 3000.",
        }),
      round: z.number().optional(),
      board: z.number().optional(),
      fen: z.string().optional(),
    }),
});

const cvDate = z.union([z.number(), z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/)]);
const cvCollection = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./content/cv" }),
  schema: () =>
    z.object({
      title: z.string(),
      from: cvDate,
      to: cvDate.optional(),
      location: z.string(),
      grade: z.string().optional(),
      type: z.enum(["education", "experience", "description", "short"]),
    }),
});

const opfmCollection = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./content/opfm" }),
  schema: () =>
    z.object({
      title: z.string(),
    }),
});

export const collections = {
  blog: blogCollection,
  writing: writingCollection,
  artifacts: artifactsCollection,
  chess: chessGamesCollection,
  cv: cvCollection,
  opfm: opfmCollection,
};
