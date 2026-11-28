import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const error = request.nextUrl.searchParams.get("error");

  if (error) {
    return new NextResponse(
      `<html><body><h1>Error Authorizing Spotify</h1><p>${error}</p></body></html>`,
      { headers: { "Content-Type": "text/html" } },
    );
  }

  if (!code) {
    return new NextResponse(
      `<html><body><h1>Missing Authorization Code</h1><p>Ensure you visited the correct authorization link.</p></body></html>`,
      { headers: { "Content-Type": "text/html" } },
    );
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const redirectUri = "http://127.0.0.1:3000/api/spotify/callback";

  if (!clientId || !clientSecret) {
    return new NextResponse(
      `<html><body><h1>Configuration Error</h1><p>Ensure SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET are set in your .env file.</p></body></html>`,
      { headers: { "Content-Type": "text/html" } },
    );
  }

  try {
    const response = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: redirectUri,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error_description ||
          data.error ||
          "Failed to exchange authorization code.",
      );
    }

    const { refresh_token } = data;

    // Return a beautiful HTML page with the refresh token and clear setup instructions
    const html = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Spotify Token Retrieval Success</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700&display=swap');
          body { font-family: 'Outfit', sans-serif; }
        </style>
      </head>
      <body class="bg-zinc-950 text-zinc-100 min-h-screen flex items-center justify-center p-6">
        <div class="max-w-xl w-full bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          <div class="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div class="flex items-center gap-3 mb-6">
            <span class="flex h-3 w-3 relative">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <h1 class="text-2xl font-bold tracking-tight text-white">Spotify Authorized Successfully!</h1>
          </div>

          <p class="text-zinc-400 text-sm mb-6 leading-relaxed">
            Your Spotify account has been authorized. Copy the refresh token below and add it to your <code class="bg-zinc-800 text-green-400 px-1.5 py-0.5 rounded font-mono text-xs">.env</code> file.
          </p>

          <div class="mb-6">
            <label class="block text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-2">Spotify Refresh Token</label>
            <div class="flex gap-2">
              <input
                id="token-input"
                type="text"
                readonly
                value="${refresh_token}"
                class="w-full bg-zinc-950 border border-zinc-855 rounded-xl px-4 py-3 text-sm font-mono text-green-400 focus:outline-none focus:border-green-500 select-all"
              />
              <button
                id="copy-btn"
                onclick="copyToken()"
                class="bg-green-500 hover:bg-green-600 active:bg-green-700 text-black font-semibold text-sm px-6 rounded-xl transition-all duration-200 shadow-md shadow-green-500/10 shrink-0"
              >
                Copy
              </button>
            </div>
          </div>

          <div class="border-t border-zinc-800 pt-6 space-y-3">
            <h2 class="text-white text-sm font-semibold">Next Steps:</h2>
            <ol class="list-decimal list-inside text-zinc-400 text-xs space-y-2 leading-relaxed pl-1">
              <li>Open the <code class="bg-zinc-800 text-zinc-300 px-1 py-0.5 rounded font-mono">.env</code> file in your portfolio codebase.</li>
              <li>Add the copied value as: <code class="bg-zinc-800 text-zinc-300 px-1 py-0.5 rounded font-mono">SPOTIFY_REFRESH_TOKEN=your_copied_token</code></li>
              <li><strong>Restart</strong> your Next.js development server to load the new environment variable.</li>
            </ol>
          </div>
        </div>

        <script>
          function copyToken() {
            const copyText = document.getElementById("token-input");
            copyText.select();
            copyText.setSelectionRange(0, 99999);
            navigator.clipboard.writeText(copyText.value);

            const btn = document.getElementById("copy-btn");
            btn.innerText = "Copied!";
            btn.classList.remove("bg-green-500", "hover:bg-green-600");
            btn.classList.add("bg-zinc-700", "text-zinc-200");

            setTimeout(() => {
              btn.innerText = "Copy";
              btn.classList.remove("bg-zinc-700", "text-zinc-200");
              btn.classList.add("bg-green-500", "hover:bg-green-600");
            }, 2000);
          }
        </script>
      </body>
      </html>
    `;

    return new NextResponse(html, {
      headers: { "Content-Type": "text/html" },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return new NextResponse(
      `<html><body><h1>Token Exchange Failed</h1><p>${message}</p></body></html>`,
      { headers: { "Content-Type": "text/html" } },
    );
  }
}
