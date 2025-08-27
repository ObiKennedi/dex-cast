import { NextResponse } from 'next/server';
import { geocode } from '@/lib/openMeteo';

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get('q');
    if (!q) return NextResponse.json({ error: 'Missing query' }, { status: 400 });

    const data = await geocode(q);
    return NextResponse.json(data);
  } catch (err) {
    console.error('geocode error', err.message || err);
    return NextResponse.json({ error: 'Failed to geocode' }, { status: 500 });
  }
}
