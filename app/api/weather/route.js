import { NextResponse } from 'next/server';
import { fetchWeather } from '@/lib/openMeteo';

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const lat = searchParams.get('lat');
    const lon = searchParams.get('lon');
    if (!lat || !lon) return NextResponse.json({ error: 'Missing lat or lon' }, { status: 400 });

    const data = await fetchWeather(lat, lon);
    return NextResponse.json(data);
  } catch (err) {
    console.error('weather error', err.message || err);
    return NextResponse.json({ error: 'Failed to fetch weather' }, { status: 500 });
  }
}