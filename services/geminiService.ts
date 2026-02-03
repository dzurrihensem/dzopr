
import { GoogleGenAI } from "@google/genai";

export const generateObjectives = async (title: string): Promise<string> => {
  if (!title) return "Sila isi tajuk program terlebih dahulu.";
  
  try {
    // Inisialisasi dilakukan di sini untuk memastikan process.env.API_KEY tersedia
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Bertindak sebagai guru di Sekolah Seni Malaysia Johor (SSEMJ). Jana 3 objektif yang sangat profesional, ringkas dan padat dalam Bahasa Melayu untuk program/aktiviti bertajuk: "${title}".
      
      Syarat:
      1. Berikan hasil terus dalam bentuk senarai bernombor 1), 2), 3).
      2. Jangan ada mukadimah atau penutup.
      3. Pastikan setiap objektif bermula dengan kata kerja (Contoh: Meningkatkan, Memupuk, Memberi).
      4. Hadkan kepada 300 aksara sahaja secara keseluruhan.`,
    });
    
    return response.text || "Maaf, AI gagal menjana teks. Sila cuba lagi.";
  } catch (error: any) {
    console.error("Gemini API Error (Objectives):", error);
    return `Ralat AI: ${error.message || "Sila pastikan sambungan internet stabil."}`;
  }
};

export const generateSummary = async (title: string): Promise<string> => {
  if (!title) return "Sila isi tajuk program terlebih dahulu.";

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Bertindak sebagai guru SSEMJ. Jana impak dan rumusan ringkas dalam Bahasa Melayu untuk program: "${title}".
      
      Syarat:
      1. Berikan 3 poin utama impak positif.
      2. Format senarai bernombor 1), 2), 3).
      3. Jangan ada ayat pengenalan.
      4. Padat dan profesional.`,
    });
    
    return response.text || "Maaf, AI gagal menjana rumusan. Sila cuba lagi.";
  } catch (error: any) {
    console.error("Gemini API Error (Summary):", error);
    return `Ralat AI: ${error.message || "Sila pastikan sambungan internet stabil."}`;
  }
};
