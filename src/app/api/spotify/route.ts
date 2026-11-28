import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const client_id = process.env.SPOTIFY_CLIENT_ID;
const client_secret = process.env.SPOTIFY_CLIENT_SECRET;
const refresh_token = process.env.SPOTIFY_REFRESH_TOKEN;

const basic = Buffer.from(`${client_id}:${client_secret}`).toString("base64");
const NOW_PLAYING_ENDPOINT = `https://api.spotify.com/v1/me/player/currently-playing`;
const RECENTLY_PLAYED_ENDPOINT = `https://api.spotify.com/v1/me/player/recently-played?limit=1`;
const TOKEN_ENDPOINT = `https://accounts.spotify.com/api/token`;

async function getAccessToken() {
  const response = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refresh_token || "",
    }),
    next: {
      revalidate: 0, // don't cache access token requests
    },
  });

  if (!response.ok) {
    throw new Error("Failed to get access token from Spotify");
  }

  return response.json();
}

export async function GET() {
  // If not configured, return a descriptive error
  if (!client_id || !client_secret || !refresh_token) {
    return NextResponse.json(
      { error: "Spotify credentials are not fully configured in environment variables." },
      { status: 400 }
    );
  }

  try {
    const { access_token } = await getAccessToken();

    // 1. Try to fetch Currently Playing
    const nowPlayingRes = await fetch(NOW_PLAYING_ENDPOINT, {
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
      next: {
        revalidate: 0, // dynamically fetched
      },
    });

    if (nowPlayingRes.status === 200) {
      const song = await nowPlayingRes.json();
      
      // If the song is a track and has an item, return currently playing
      if (song && song.item && song.currently_playing_type === "track") {
        const isPlaying = song.is_playing;
        const title = song.item.name;
        const artist = song.item.artists.map((_artist: { name: string }) => _artist.name).join(", ");
        const album = song.item.album.name;
        const albumImageUrl = song.item.album.images[0]?.url || "";
        const songUrl = song.item.external_urls.spotify;
        const progressMs = song.progress_ms;
        const durationMs = song.item.duration_ms;

        return NextResponse.json(
          {
            isPlaying,
            title,
            artist,
            album,
            albumImageUrl,
            songUrl,
            progressMs,
            durationMs,
          },
          {
            headers: {
              "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
            },
          }
        );
      }
    }

    // 2. Fallback to Recently Played if currently playing is empty or paused (and no item)
    const recentlyPlayedRes = await fetch(RECENTLY_PLAYED_ENDPOINT, {
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
      next: {
        revalidate: 0,
      },
    });

    if (recentlyPlayedRes.status === 200) {
      const recentlyPlayed = await recentlyPlayedRes.json();
      
      if (recentlyPlayed && recentlyPlayed.items && recentlyPlayed.items.length > 0) {
        const recentTrack = recentlyPlayed.items[0].track;
        const title = recentTrack.name;
        const artist = recentTrack.artists.map((_artist: { name: string }) => _artist.name).join(", ");
        const album = recentTrack.album.name;
        const albumImageUrl = recentTrack.album.images[0]?.url || "";
        const songUrl = recentTrack.external_urls.spotify;
        const progressMs = 0;
        const durationMs = recentTrack.duration_ms;

        return NextResponse.json(
          {
            isPlaying: false,
            isRecent: true,
            title,
            artist,
            album,
            albumImageUrl,
            songUrl,
            progressMs,
            durationMs,
          },
          {
            headers: {
              "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
            },
          }
        );
      }
    }

    // 3. If neither worked, return empty state
    return NextResponse.json(
      { isPlaying: false, title: null },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      }
    );
  } catch (err: unknown) {
    console.error("Spotify API error:", err);
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { error: "Error fetching data from Spotify API: " + message },
      { status: 500 }
    );
  }
}
