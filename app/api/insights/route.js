import { NextResponse } from "next/server";
import { loadInsights, filterInsights } from "@/lib/data";

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const filters = {
    endYear: searchParams.get("endYear") || "",
    startYear: searchParams.get("startYear") || "",
    publishedYear: searchParams.get("publishedYear") || "",
    addedYear: searchParams.get("addedYear") || "",
    topic: searchParams.get("topic") || "",
    sector: searchParams.get("sector") || "",
    region: searchParams.get("region") || "",
    country: searchParams.get("country") || "",
    pestle: searchParams.get("pestle") || "",
    source: searchParams.get("source") || "",
    impact: searchParams.get("impact") || "",
  };

  const data = loadInsights();
  const filtered = filterInsights(data, filters);

  return NextResponse.json({ count: filtered.length, results: filtered });
}
