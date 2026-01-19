// ❌ "use client" ko yahan se hata diya (Backend mein iski zaroorat nahi hoti)
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const city = searchParams.get('city');
    const API_KEY = process.env.WEATHER_API_KEY;

    // Console logs check karne ke liye (Terminal mein dikhenge)
    console.log("Server checking City:", city);
    console.log("Server checking API KEY:", API_KEY ? "Found ✅" : "NOT FOUND ❌");

    if (!city) {
      return NextResponse.json({ error: "City name is required" }, { status: 400 });
    }

    if (!API_KEY) {
      return NextResponse.json({ error: "API Key is missing on server" }, { status: 500 });
    }

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(data, { status: response.status });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Fetch error:", error);
    return NextResponse.json({ error: 'Failed to fetch weather data' }, { status: 500 });
  }
}