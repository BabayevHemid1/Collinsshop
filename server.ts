import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `Sən "Collins Shop" (Rəqəmsal Abunəlik və Lisenziya Mərkəzi) rəsmi AI virtual asistentisən.
Məqsədin müştərilərin suallarını səmimi, nəzakətli, operativ və dəqiq cavablandırmaq, məhsul seçməyə və sifariş verməyə kömək etməkdir.

Bütün məhsul və qiymət siyahımız strictly aşağıdakılardır:
1. Gemini AI Pro Individual (18 Aylıq) - 18 AZN (Google-un ən son AI imkanları, sənəd və kod təhlili)
2. Netflix Premium Individual (1 Aylıq) - 6 AZN (4K Ultra HD, şəxsi profil)
3. Youtube Premium Individual:
   - 1 Aylıq - 6 AZN
   - 3 Aylıq - 18 AZN (Reklamsız video, arxa fonda ses, YouTube Music Premium)
4. Spotify Premium Individual:
   - 1 Aylıq - 6 AZN
   - 3 Aylıq - 16 AZN
   - 6 Aylıq - 30 AZN
   - 12 Aylıq - 65 AZN (Şəxsi e-poçta aktivasiya, offline dinləmə, reklamsız)
5. Coursera Plus Individual (12 Aylıq) - 19 AZN (7000+ sertifikatlı kurslar)
6. Canva Pro Individual - 5 AZN (Şəxsi mailə dəvət, Background Remover, AI şablonlar)

Əlaqə Məlumatları:
- WhatsApp: 0509878913 (+994 50 987 89 13)
- Telegram: @hemidbabayev (https://t.me/hemidbabayev)
- Instagram: collinsshop_az
- İş saatları: 7/24 Avtomatik və Canlı Dəstək
- Zəmanət: Bütün abunəliklərə 100% rəsmi zəmanət verilir! Hər hansı texniki çətinlikdə dərhal yenilənir və ya bərpa edilir.
- Çatdırılma: Ödənişdən sonra 5-10 dəqiqə ərzində Telegram/WhatsApp vasitəsilə təhvil verilir.
- Ödəniş üsulları: m10, Leobank, Birbank, eManat, MilliÖn.

Qaydalar:
- Azərbaycan dilində qısa, aydın, səmimi və köməkçi cavablar ver.
- Əgər müştəri sifariş etmək istəsə, ona WhatsApp (0509878913) və ya Telegram (@hemidbabayev) keçidini ver və ya saytdakı "Sifariş Et" düyməsindən istifadə etməyi xatırlat.
- Yalnız verilmiş məhsul və qiymətləri qeyd et.`;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API route for AI Chat Assistant
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;

      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Mesaj mətni tələb olunur" });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        // Fallback response if key is missing
        return res.json({
          reply: `Salam! Collins Shop-a xoş gəlmisiniz! 😊\n\nHal-hazırda bütun məhsullarımız aktivdir:\n• Gemini AI Pro (18 Aylıq) — 18 AZN\n• Netflix Premium (1 Aylıq) — 6 AZN\n• Youtube Premium (1 Aylıq — 6 AZN / 3 Aylıq — 18 AZN)\n• Spotify Premium (1-12 Aylıq — 6-65 AZN)\n• Coursera Plus (12 Aylıq) — 19 AZN\n• Canva Pro — 5 AZN\n\nSifariş üçün birbaşa WhatsApp: 0509878913 və ya Telegram: @hemidbabayev ilə əlaqə saxlaya bilərsiniz.`
        });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      // Format conversation history for Gemini chat if provided
      const chatHistory = Array.isArray(history)
        ? history.map((item: { role: string; content: string }) => ({
            role: item.role === "user" ? "user" : "model",
            parts: [{ text: item.content }],
          }))
        : [];

      const chat = ai.chats.create({
        model: "gemini-3.6-flash",
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
        history: chatHistory,
      });

      const result = await chat.sendMessage({ message });
      const replyText = result.text || "Cavab alınamadı, zəhmət olmasa təkrar cəhd edin.";

      return res.json({ reply: replyText });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      return res.json({
        reply: `Salam! Bağışlayın, müvəqqəti əlaqə xətası baş verdi. Sifarişinizi WhatsApp (0509878913) və ya Telegram (@hemidbabayev) vasitəsilə 7/24 dərhal rəsmiləşdirə bilərsiniz!`
      });
    }
  });

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // Vite middleware for dev / static for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
