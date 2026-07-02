import { NextResponse } from "next/server";
import { getFilterOptions } from "@/lib/data";

export async function GET() {
  const options = getFilterOptions();
  return NextResponse.json(options);
}
