import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { sql } from "@/lib/db";

const querySchema = z.object({
  city: z.string().trim().min(2).max(80).optional(),
  kind: z.enum(["service", "job", "course", "request"]).optional(),
});

export async function GET(request: NextRequest) {
  const parsed = querySchema.safeParse(Object.fromEntries(request.nextUrl.searchParams));
  if (!parsed.success) return NextResponse.json({ error: "Filtros inválidos." }, { status: 400 });
  if (!sql) return NextResponse.json({ error: "Banco de dados não configurado." }, { status: 503 });

  const { city, kind } = parsed.data;
  const listings = await sql`
    SELECT l.id, l.title, l.category, l.neighborhood, l.kind, l.is_featured, l.published_at,
           c.name AS city_name, p.display_name, p.is_verified, p.reputation_score
    FROM listings l
    JOIN cities c ON c.id = l.city_id
    LEFT JOIN profiles p ON p.id = l.owner_id
    WHERE l.status = 'published'
      AND (${city ?? null}::text IS NULL OR c.slug = ${city ?? null})
      AND (${kind ?? null}::listing_kind IS NULL OR l.kind = ${kind ?? null}::listing_kind)
    ORDER BY l.is_featured DESC, l.published_at DESC
    LIMIT 24
  `;

  return NextResponse.json({ listings });
}
