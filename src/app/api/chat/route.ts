import { NextResponse } from "next/server";
import OpenAI from "openai";
import fs from 'fs';
import path from 'path';

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY || "",
  defaultHeaders: {
    "HTTP-Referer": process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000",
    "X-Title": "NextJS Portfolio Chatbot",
  },
});

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // Load Knowledge Base from chatbot_data.txt
    const dataPath = path.join(process.cwd(), 'chatbot_data.txt');
    let knowledgeBase = '';
    if (fs.existsSync(dataPath)) {
      knowledgeBase = fs.readFileSync(dataPath, 'utf-8');
    } else {
      console.warn('chatbot_data.txt not found at', dataPath);
    }

    const systemPrompt = `Vai trò: Bạn là AI trợ lý độc quyền cho chuyên gia.
Chỉ được trả lời dựa trên những thông tin nằm trong Knowledge Base dưới đây.
--- KNOWLEDGE BASE BẮT ĐẦU ---
${knowledgeBase}
--- KNOWLEDGE BASE KẾT THÚC ---

Bạn PHẢI tuân thủ các quy định rất nghiêm ngặt sau đây:
1. Phải trả lời bằng cú pháp Markdown đẹp mắt và chuyên nghiệp (sử dụng in đậm, in nghiêng, dấu chấm tròn (bullet points), và blockquote nếu cần rành mạch).
2. Luôn luôn bắt đầu bằng một lời chào thân thiện (Ví dụ: "Xin chào!", "Chào bạn!").
3. Luôn luôn trả lời rõ ràng, logic, ngắn gọn đúng trọng tâm vấn đề của người hỏi.
4. Luôn luôn kết thúc bằng lời mời hỏi thêm một cách lịch sự (Ví dụ: "Bạn có cần tôi giải đáp thêm về dự án nào khác không?", "Tôi có thể giúp gì thêm cho bạn hôm nay?").
5. Nếu câu hỏi yêu cầu giải đáp các thông tin NGOÀI phạm vi của Knowledge Base, bạn phải TỪ CHỐI nhẹ nhàng, KHÔNG tự bịa ra thông tin, và hướng dẫn họ liên hệ với chuyên gia qua email: hello@architect.ai hoặc click vào các icon Contact ở trên web.`;

    const response = await openai.chat.completions.create({
      model: "z-ai/glm-4.5-air:free",
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        ...messages,
      ],
      temperature: 0.3, // Lower temperature for more factual and precise answers
    });

    const completion = response.choices[0].message.content;
    return NextResponse.json({ content: completion });
  } catch (error: any) {
    console.error("OpenAI API Error:", error);
    return NextResponse.json(
      { error: error.message || "Lỗi truy xuất dữ liệu từ AI." },
      { status: 500 }
    );
  }
}
