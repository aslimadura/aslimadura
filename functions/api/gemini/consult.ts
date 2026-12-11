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
      query?: unknown;
      ageGroup?: unknown;
      gender?: unknown;
      concern?: unknown;
      catalogSummary?: unknown;
    };

    const query =
      typeof body.query === 'string' ? body.query.trim().slice(0, 1200) : '';
    if (!query) {
      return new Response(
        JSON.stringify({ error: 'Pertanyaan konsultasi wajib diisi.' }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    const ageGroup =
      typeof body.ageGroup === 'string' ? body.ageGroup.slice(0, 60) : 'Dewasa';
    const gender =
      typeof body.gender === 'string' ? body.gender.slice(0, 40) : 'Umum';
    const concern =
      typeof body.concern === 'string'
        ? body.concern.slice(0, 120)
        : 'Kesehatan Umum';
    const catalogSummary =
      typeof body.catalogSummary === 'string'
        ? body.catalogSummary.slice(0, 2000)
        : 'Empot-Empot Super Madura, Galian Singset Tradisional, Sehat Lelaki Stamina Madura, Kunyit Asam Sirih Segar, Pegal Linu & Sendi Herbal, Jahe Merah Madu Hutan, Beras Kencur Rempah Keraton, Oleh-Oleh Khas & Souvenir Batik Madura.';

    const systemInstruction = `Anda adalah Ahli Jamu Tradisional & Kurator Produk Asli Madura. Gunakan bahasa Indonesia hangat, modern, terpercaya, dan patuh regulasi BPOM (tanpa klaim medis berlebihan). Rekomendasikan 1-2 produk paling relevan dari katalog:\n${catalogSummary}`;
    const userPrompt = `Profil Pembeli: Usia ${ageGroup}, Gender ${gender}, Fokus: ${concern}.\nPertanyaan: ${query}\n\nBerikan jawaban ringkas dan terstruktur: (1) Sinergi bahan alami, (2) Rekomendasi produk & aturan konsumsi, (3) Tips pendukung.`;

    const model = 'gemini-2.5-flash';
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
      apiKey
    )}`;

    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
      }),
    });

    if (!upstream.ok) {
      return new Response(
        JSON.stringify({
          error: 'Layanan konsultasi sedang sibuk. Silakan coba beberapa saat lagi.',
        }),
        { status: 502, headers: JSON_HEADERS }
      );
    }

    const data = (await upstream.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const text =
      data.candidates?.[0]?.content?.parts
        ?.map((p) => p.text ?? '')
        .join('')
        .trim() || 'Tidak ada respons dari asisten herbal.';

    return new Response(JSON.stringify({ text, modelUsed: model }), {
      status: 200,
      headers: JSON_HEADERS,
    });
  } catch {
    return new Response(
      JSON.stringify({ error: 'Terjadi gangguan saat memproses konsultasi.' }),
      { status: 500, headers: JSON_HEADERS }
    );
  }
};
