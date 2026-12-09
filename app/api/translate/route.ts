import { NextRequest, NextResponse } from "next/server";

const ALLOWED_TARGETS = new Set(["id", "en", "de", "nl", "ja", "zh-CN", "fr"]);

async function translateSingle(text: string, target: string): Promise<string> {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(target)}&dt=t&q=${encodeURIComponent(text)}`;
  const res = await fetch(url, { cache: "force-cache" });
  if (!res.ok) return text;
  const data = (await res.json()) as Array<Array<[string, ...unknown[]]>>;
  if (!Array.isArray(data) || !Array.isArray(data[0])) return text;
  return data[0].map((chunk) => chunk[0] ?? "").join("") || text;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { texts?: unknown; target?: unknown };
    const target =
      typeof body.target === "string" && ALLOWED_TARGETS.has(body.target)
        ? body.target
        : "en";
    const texts = Array.isArray(body.texts)
      ? body.texts
          .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
          .slice(0, 60)
      : [];

    if (texts.length === 0) {
      return NextResponse.json({ translations: [] });
    }

    const translations = await Promise.all(
      texts.map(async (text) => {
        try {
          return await translateSingle(text, target);
        } catch {
          return text;
        }
      })
    );

    return NextResponse.json({ translations });
  } catch {
    return NextResponse.json({ translations: [] }, { status: 200 });
  }
}
