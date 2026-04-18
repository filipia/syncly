export const maxDuration = 30;

export async function POST(req: Request) {
  const { url } = (await req.json()) as { url: string };
  if (!url) {
    return Response.json({ error: 'Missing url' }, { status: 400 });
  }
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (SynclyBot/1.0; +https://syncly.ai) AppleWebKit/537.36',
      },
      redirect: 'follow',
    });
    if (!res.ok) {
      return Response.json(
        { error: `Fetch failed: ${res.status} ${res.statusText}` },
        { status: 502 }
      );
    }
    const html = await res.text();
    const text = htmlToText(html);
    const wordCount = text.split(/\s+/).filter(Boolean).length;
    const host = new URL(url).host;
    return Response.json({
      label: host,
      meta: `Web page · ${wordCount.toLocaleString()} words`,
      text,
    });
  } catch (e: any) {
    return Response.json({ error: e.message ?? String(e) }, { status: 500 });
  }
}

function htmlToText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<\/(p|div|li|h[1-6]|br|section|article)>/gi, '\n')
    .replace(/<br\s*\/?\s*>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s+/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, 30000);
}
