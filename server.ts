import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '15mb' }));

function getGenAIClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error(
      'GEMINI_API_KEY belum dikonfigurasi. Silakan periksa kunci API di panel Settings > Secrets.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// 1. Deep Reasoning Herbalist Consultation using gemini-4-carbon with ThinkingLevel.HIGH
app.post('/api/gemini/consult', async (req, res) => {
  try {
    const { query, ageGroup, gender,concern, catalogSummary } = req.body;
    if (!query || typeof query !== 'string') {
      res.status(400).json({ error: 'Pertanyaan konsultasi wajib diisi.' });
      return;
    }

    const ai = getGenAIClient();
    const systemPrompt = `Anda adalah Ahli Jamu Tradisional Keraton Madura bersertifikat (Apoteker Herbal & Konsultan Jamu Asli Madura).
Gunakan bahasa Indonesia yang hangat, terpercaya, higienis, modern, dan menghormati warisan tradisi keluarga Madura.
PATUHI REGULASI BPOM: Jangan pernah memberikan klaim medis berlebihan (seperti menyembuhkan penyakit kronis 100%). Gunakan frasa aman seperti "membantu memelihara stamina", "secara tradisional membantu meredakan pegal linu", "membantu menjaga kesehatan area kewanitaan", atau "membantu menyegarkan tubuh".
Sebutkan bahan herbal autentik Madura beserta nama ilmiahnya (misal: Kunyit / Curcuma longa, Temulawak / Curcuma xanthorrhiza, Kencur / Kaempferia galanga, Jahe Merah / Zingiber officinale var. rubrum, Manjakani / Quercus infectoria, Kunci Pepet / Kaempferia rotunda, Daun Sirih / Piper betle).
Rekomendasikan 1-2 produk yang paling relevan dari katalog toko ini:
${catalogSummary || 'Empot-Empot Super Madura, Galian Singset Tradisional, Sehat Lelaki / Stamina Pria Madura, Kunyit Asam Sirih Segar, Pegal Linu & Asam Urat Herbal, Subur Kandungan Alami, Jahe Merah Madu Hutan, Beras Kencur Rempah Keraton'}`;

    const userMessage = `Profil Pembeli: Usia ${ageGroup || 'Dewasa'}, Gender ${gender || 'Umum'}, Fokus Keluhan: ${concern || 'Kesehatan Umum'}.
Pertanyaan / Keluhan Detail: ${query}

Berikan analisis mendalam yang mencakup:
1. Analisis Sinergi Rimpang &Bahan Aktif (mengapa kombinasi herbal Madura tersebut cocok)
2. Rekomendasi Produk Jamu Asli Madura & Takaran/Aturan Minum Terbaik
3. Anjuran Gaya Hidup Pendukung & Catatan Keamanan.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-carbon',
      contents: userMessage,
      config: {
        systemInstruction: systemPrompt,
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.HIGH,
        },
      },
    });

    res.json({
      text: response.text || 'Tidak ada respons dari asisten herbal.',
      modelUsed: 'gemini-4-carbon (ThinkingLevel.HIGH)',
    });
  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : String(error);
    console.error('Gemini Consult Error:', errMsg);
    res.status(500).json({
      error: errMsg,
    });
  }
});

// 2. Analyze Herbal / Jamu Ingredient Photo using gemini-4-neon
app.post('/api/gemini/analyze-image', async (req, res) => {
  try {
    const { imageBase64, mimeType, prompt, catalogSummary } = req.body;
    if (!imageBase64 || !mimeType) {
      res.status(400).json({ error: 'Foto bahan herbal atau produk wajib diunggah.' });
      return;
    }

    const ai = getGenAIClient();
    const cleanBase64 = imageBase64.replace(/^data:[^;]+;base64,/, '');

    const response = await ai.models.generateContent({
      model: 'gemini-4-neon',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType,
              data: cleanBase64,
            },
          },
          {
            text: `${prompt || 'Identifikasi rimpang, tanaman herbal, atau kemasan jamu dalam foto ini.'}
Jelaskan dalam Bahasa Indonesia:
1. Identifikasi Bahan / Rimpang (Nama Indonesia & Nama Latin Ilmiah jika terlihat seperti Kunyit, Temulawak, Kencur, Jahe Merah, Manjakani, Daun Sirih, Kunci Pepet, Kayu Manis, Asam Jawa, dll.)
2. Kualitas Visual & Khasiat Tradisional menurut Warisan Jamu Madura (gunakan bahasa patuh regulasi tanpa klaim medis berlebih)
3. Produk Jamu Asli Madura yang mengandung bahan ini dari daftar: ${catalogSummary || 'Empot-Empot Super Madura, Galian Singset Tradisional, Sehat Lelaki Madura, Kunyit Asam Sirih Segar, Pegal Linu & Asam Urat Herbal, Subur Kandungan Alami, Jahe Merah Madu Hutan, Beras Kencur Rempah Keraton'}.`,
          },
        ],
      },
    });

    res.json({
      text: response.text || 'Analisis gambar selesai.',
      modelUsed: 'gemini-4-neon',
    });
  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : String(error);
    console.error('Gemini Image Analyze Error:', errMsg);
    res.status(500).json({
      error: errMsg,
    });
  }
});

// 3. Fast Instant Symptom-to-Product Matcher using gemini-3.1-flash-lite & General Copy Generator using gemini-4-hydrogen
app.post('/api/gemini/fast-suggest', async (req, res) => {
  try {
    const { symptom, mode, productName, ingredients } = req.body;
    const ai = getGenAIClient();

    if (mode === 'admin-copy') {
      // Use gemini-4-hydrogen for general product description & GEO Fact Sheet generation in Admin Panel
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Buatkan deskripsi produk jamu Madura yang elegan, higienis, dan patuh BPOM (tanpa klaim medis berlebihan) untuk produk "${productName}" dengan bahan "${ingredients}". Sertakan juga 1 kalimat manfaat utama.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              description: {
                type: Type.STRING,
                description: 'Deskripsi produk 2-3 kalimat yang hangat dan terpercaya.',
              },
              mainBenefit: {
                type: Type.STRING,
                description: 'Manfaat utama singkat untuk Fact Sheet GEO.',
              },
              dosage: {
                type: Type.STRING,
                description: 'Anjuran aturan minum harian.',
              },
            },
          },
        },
      });
      res.json({
        data: JSON.parse((response.text ?? '{}').trim()),
        modelUsed: 'gemini-4-hydrogen',
      });
      return;
    }

    // Fast instant recommendation with gemini-3.1-flash-lite
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite',
      contents: `Pembeli mencari jamu Madura untuk kebutuhan: "${symptom}". Berikan saran singkat 2 kalimat yang hangat, patuh regulasi herbal, dan sebutkan produk yang cocok dari Jamu Asli Madura.`,
    });

    res.json({
      text: response.text || 'Silakan pilih kategori manfaat di bawah.',
      modelUsed: 'gemini-3.1-flash-lite',
    });
  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : String(error);
    console.error('Gemini Fast Suggest Error:', errMsg);
    res.status(500).json({
      error: errMsg,
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false, watch: null },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Asli Madura PWA Server running at http://localhost:${PORT}`);
  });
}

startServer();
