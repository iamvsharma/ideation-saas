import { NextResponse } from "next/server";

// Character-to-pixel width maps (based on Arial/Roboto proportions)
const charWidths: Record<string, number> = {
  a: 7, b: 7, c: 6, d: 7, e: 7, f: 4, g: 7, h: 7, i: 3, j: 3, k: 6, l: 3, m: 11,
  n: 7, o: 7, p: 7, q: 7, r: 4, s: 6, t: 4, u: 7, v: 6, w: 9, x: 6, y: 6, z: 6,
  A: 9, B: 9, C: 10, D: 10, E: 9, F: 8, G: 10, H: 10, I: 4, J: 7, K: 9, L: 8, M: 11,
  N: 10, O: 10, P: 9, Q: 10, R: 9, S: 9, T: 8, U: 10, V: 9, W: 13, X: 9, Y: 9, Z: 9,
  " ": 3, ".": 3, ",": 3, "-": 4, "_": 6, "/": 4, "\\": 4, "|": 3, "(": 4, ")": 4,
  "[": 4, "]": 4, "{": 4, "}": 4, "?": 7, "!": 4, ":": 3, ";": 3, "@": 13, "#": 8,
  "$": 7, "%": 11, "^": 6, "&": 8, "*": 5, "+": 7, "=": 7, "<": 7, ">": 7,
};

function calculatePixelWidth(str: string, defaultWidth: number = 7.5): number {
  let width = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    width += charWidths[char] ?? defaultWidth;
  }
  return width;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title = "", description = "" } = body;

    const titleWidth = calculatePixelWidth(title, 8.5);
    const descWidth = calculatePixelWidth(description, 6.8);

    const TITLE_MAX_PX = 580;
    const DESC_MAX_PX = 990;

    const isTitleTruncated = titleWidth > TITLE_MAX_PX;
    const isDescTruncated = descWidth > DESC_MAX_PX;

    // Generate simulated truncated preview text
    let displayTitle = title;
    if (isTitleTruncated) {
      let temp = "";
      let tempW = 0;
      for (let i = 0; i < title.length; i++) {
        const w = charWidths[title[i]] ?? 8.5;
        if (tempW + w > TITLE_MAX_PX - 15) {
          temp += "...";
          break;
        }
        temp += title[i];
        tempW += w;
      }
      displayTitle = temp;
    }

    let displayDesc = description;
    if (isDescTruncated) {
      let temp = "";
      let tempW = 0;
      for (let i = 0; i < description.length; i++) {
        const w = charWidths[description[i]] ?? 6.8;
        if (tempW + w > DESC_MAX_PX - 20) {
          temp += "...";
          break;
        }
        temp += description[i];
        tempW += w;
      }
      displayDesc = temp;
    }

    return NextResponse.json({
      title: {
        widthPx: Math.round(titleWidth),
        maxPx: TITLE_MAX_PX,
        percentage: Math.min(100, Math.round((titleWidth / TITLE_MAX_PX) * 100)),
        isTruncated: isTitleTruncated,
        display: displayTitle,
      },
      description: {
        widthPx: Math.round(descWidth),
        maxPx: DESC_MAX_PX,
        percentage: Math.min(100, Math.round((descWidth / DESC_MAX_PX) * 100)),
        isTruncated: isDescTruncated,
        display: displayDesc,
      },
    });
  } catch (error: any) {
    console.error("[SEO Serp-Preview API] Width validation failed:", error);
    return NextResponse.json(
      { error: "Internal server error occurred during layout simulation." },
      { status: 500 }
    );
  }
}
