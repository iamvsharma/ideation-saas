import { NextResponse } from "next/server";
import { tagService } from "@/lib/taxonomy";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") || "";
  
  const response = await tagService.searchTags(query);
  if (!response.success) {
    return NextResponse.json({ error: response.error }, { status: 400 });
  }
  return NextResponse.json(response.data);
}

export async function POST(request: Request) {
  try {
    const { name } = await request.json();
    const response = await tagService.createTag(name);
    
    if (!response.success) {
      return NextResponse.json({ error: response.error }, { status: 400 });
    }
    return NextResponse.json(response.data, { status: 201 });
  } catch {
    return NextResponse.json({ error: "INVALID_JSON_PAYLOAD" }, { status: 400 });
  }
}
