interface CloudflareEnv {
  GEMINI_API_KEY?: string;
}

interface CloudflareContext {
  request: Request;
  env: CloudflareEnv;
}

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
};

export const onRequestPost = async (
  context: CloudflareContext
): Promise<Response> => {
  try {
    const apiKey = (context.env.GEMINI_API_KEY ?? '').trim();
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      return new Response(
        JSON.stringify({
          error:
            'GEMINI_API_KEY belum diatur di Cloudflare Pages > Settings > Environment variables.',
        }),
        { status: 503, headers: JSON_HEADERS }
      );
    }

    const body = (await context.request.json()) as {
      symptom?: unknown;
      mode?: unknown;
      productName?: unknown;
      ingredients?: unknown;
    };

    const mode = typeof body.mode === 'string' ? body.mode : 'suggest';
    const model = 'gemini-2.5-flash';
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
      apiKey
    )}`;

    if (mode === 'admin-copy') {
      const productName =
        typeof body.productName === 'string'
          ? body.productName.trim().slice(0, 120)
          : 'Produk Asli Madura';
      const ingredients =
        typeof body.ingredients === 'string'
          ? body.ingredients.trim().slice(0, 300)
          : 'Rempah herbal pilihan Asli Madura';

      const upstream = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: `Buatkan deskripsi produk Asli Madura yang elegan, higienis, dan patuh BPOM (tanpa klaim medis berlebihan) untuk "${productName}" berbahan "${ingredients}". Balas HANYA dalam JSON valid dengan kunci: description, mainBenefit, dosage.`,
                },
              ],
            },
          ],
          generationConfig: { responseMimeType: 'application/json' },
        }),
      });

      if (!upstream.ok) {
        return new Response(
          JSON.stringify({ error: 'Gagal membuat deskripsi otomatis.' }),
          { status: 502, headers: JSON_HEADERS }
        );
      }

      const payload = (await upstream.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };
      const rawJson =
        payload.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '{}';

      return new Response(
        JSON.stringify({ data: JSON.parse(rawJson), modelUsed: model }),
        { status: 200, headers: JSON_HEADERS }
      );
    }

    const symptom =
      typeof body.symptom === 'string' ? body.symptom.trim().slice(0, 240) : '';
    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: `Pembeli mencari produk Asli Madura untuk kebutuhan: "${symptom}". Berikan saran singkat 2 kalimat yang hangat, patuh regulasi herbal, dan sebutkan produk yang cocok.`,
              },
            ],
          },
        ],
      }),
    });

    if (!upstream.ok) {
      return new Response(
        JSON.stringify({ error: 'Gagal memproses saran cepat.' }),
        { status: 502, headers: JSON_HEADERS }
      );
    }

    const payload = (await upstream.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };
    const text =
      payload.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      'Silakan pilih kategori produk yang sesuai di katalog kami.';

    return new Response(JSON.stringify({ text, modelUsed: model }), {
      status: 200,
      headers: JSON_HEADERS,
    });
  } catch {
    return new Response(
      JSON.stringify({ error: 'Terjadi gangguan pada layanan saran cepat.' }),
      { status: 500, headers: JSON_HEADERS }
    );
  }
};
