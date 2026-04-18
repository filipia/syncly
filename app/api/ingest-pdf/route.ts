import { PDFParse } from 'pdf-parse';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const file = form.get('file');
    if (!(file instanceof File)) {
      return Response.json({ error: 'Missing file' }, { status: 400 });
    }
    const bytes = await file.arrayBuffer();
    const parser = new PDFParse({ data: new Uint8Array(bytes) });
    const result = await parser.getText();
    await parser.destroy();
    const text = (result.text || '').trim();
    const words = text.split(/\s+/).filter(Boolean).length;
    const pages = result.total ?? result.pages.length;
    const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
    return Response.json({
      label: file.name,
      meta: `PDF · ${pages} page${pages === 1 ? '' : 's'} · ${sizeMB} MB`,
      text: text.slice(0, 30000),
      wordCount: words,
    });
  } catch (e: any) {
    return Response.json({ error: e.message ?? String(e) }, { status: 500 });
  }
}
