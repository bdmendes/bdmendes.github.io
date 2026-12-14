import type { CollectionEntry } from "astro:content";
import { getCollection } from "astro:content";

const myName = "Bruno Mendes";

export function validateBody(title: string, body: string) {
  if (body.includes(" -") || body.includes(" –")) {
    throw new Error(
      `"${title}" contains a dash ("-") or an en-dash ("–") after a space. Please replace it with an em-dash ("—").`,
    );
  }
}

export function createSlug(title: string) {
  return title
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-")
    .replace(/[^\w-]/g, "")
    .replace(/^-+|-+$/g, "");
}

export function escapePath(segment: string) {
  return segment.replace(/[/~%?#\\]/g, (char) =>
    "~" + char.charCodeAt(0).toString(16).toUpperCase(),
  );
}

export function sortedByDate<C extends { id: string; data: any }>(
  entry: C[],
  yearPriority: boolean = false,
): C[] {
  return entry.sort((a, b) => {
    const yearDiff = b.data.year - a.data.year;
    if (yearPriority && !Number.isNaN(yearDiff) && yearDiff != 0) {
      return yearDiff;
    }

    const dateDiff = extractDate(b.id).valueOf() - extractDate(a.id).valueOf();
    if (dateDiff != 0) {
      return dateDiff;
    }

    const roundDiff = b.data.round - a.data.round;
    if (!Number.isNaN(roundDiff) && roundDiff != 0) {
      return roundDiff;
    }

    if (!Number.isNaN(yearDiff) && yearDiff != 0) {
      return yearDiff;
    }

    return 0;
  });
}

export function buildChessMetaTags(round?: number, board?: number) {
  let metaTags: string[] = [];
  if (round != null) {
    metaTags.push("Round " + round!.toString());
  }
  if (board != null) {
    metaTags.push("Board " + board!.toString());
  }
  return metaTags;
}

export function createChessSlug(game: CollectionEntry<"chess">) {
  return `${game.id.split("-").slice(0, 3).join("-")}_${game.data.white ?? ""}_${game.data.black ?? ""}`
    .toLowerCase()
    .replace(/\s+/g, "_")
    .split("/")[1];
}

export function createChessDescription(game: CollectionEntry<"chess">) {
  return `Chess game played between ${game.data.white ?? myName} and ${game.data.black ?? myName}.`;
}

export function createChessTitle(
  game: CollectionEntry<"chess">,
  showElo: boolean = true,
) {
  return `${game.data.white ?? myName} ${showElo && game.data.whiteElo ? `(${game.data.whiteElo})` : ""}
    ${game.data.result} ${game.data.black ?? myName} ${showElo && game.data.blackElo ? `(${game.data.blackElo})` : ""}`;
}

export function createChessTitleSplit(game: CollectionEntry<"chess">) {
  return [
    `${game.data.white ?? myName} ${game.data.result.split("-")[0]}`,
    `${game.data.black ?? myName} ${game.data.result.split("-")[1]}`,
  ];
}

export function capitalize(val: string) {
  return String(val).charAt(0).toUpperCase() + String(val).slice(1);
}

export function extractDate(path: string): Date {
  const regex = /(\d{4}-\d{2}-\d{2})/;
  const match = path.match(regex) ?? ["1980-01-01"];
  return new Date(match[0]);
}

export function dateTag(path: string) {
  return [extractDate(path).getFullYear().toString()];
}

export function extractDescription(body: string) {
  let processed = body
    .split("\n\n")
    .filter((s) => s.trimStart()[0] !== ">" && s.trimStart()[0] !== "#") // Exclude quotes and headers
    .map((s) =>
      s
        .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1") // Keep link text without URLs
        .replace(/[\*>]|\[\^[^\]]+\]/g, ""), // Clean markdown elements
    )
    .join(" ") // Combine paragraphs
    .replace(/\n/g, "") // Remove newlines
    .replace(/ {2,}/g, " / ") // Replace multiple spaces with slashes
    .replace(/[,:.!?] \//g, " /") // Tidy up spacing around slashes
    .trim();

  const end_punct = ["?", "!", ".", "/", ";"];
  const punct = [",", ":", ")"].concat(end_punct);
  const min_length = 120;
  const min_length_small = 80;

  let par_count = 0;
  for (let i = 0; i < processed.length; i++) {
    if (processed[i] == "(") {
      par_count += 1;
    } else if (processed[i] == ")") {
      par_count -= 1;
    }

    if (par_count == 0 && punct.includes(processed[i])) {
      if (
        i >= min_length ||
        (end_punct.includes(processed[i]) && i >= min_length_small)
      ) {
        processed = !["?", "!"].includes(processed[i])
          ? processed.substring(0, i).trimEnd() + "."
          : processed.substring(0, i + 1);
        break;
      }
    }
  }

  return processed;
}

function gamePoint(game: any): number {
  if (game.data.result === "1/2-1/2") return 0.5;
  else if (
    (game.data.result === "1-0" && (game.data.black ?? myName) !== myName) ||
    (game.data.result === "0-1" && (game.data.white ?? myName) !== myName)
  )
    return 1;
  else return 0;
}

export function gameColor(game: any) {
  const point = gamePoint(game);
  if (point === 0.5) return "grey";
  if (point === 1) return "green";
  return "red";
}

export async function getChessPoints(tournament?: string) {
  const games = await getCollection("chess");
  const matching = tournament
    ? games.filter((p) => p.data.tournament === tournament)
    : games;
  const points = matching.map((game) => gamePoint(game));
  return [points.reduce((total, n) => total + n, 0), matching.length];
}
