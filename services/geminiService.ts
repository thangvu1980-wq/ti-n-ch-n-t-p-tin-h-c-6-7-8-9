import { GoogleGenAI, Type } from "@google/genai";
import { EssayFeedback, Question } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const gradeEssayAnswer = async (
  question: Question,
  studentAnswer: string
): Promise<EssayFeedback> => {
  if (!process.env.API_KEY) {
    return {
      score: 0,
      feedback: "Chưa cấu hình API Key. Vui lòng kiểm tra lại hệ thống.",
      suggestion: "Không thể kết nối với AI."
    };
  }

  const prompt = `
    Bạn là một giáo viên Tin học THCS nhiệt tình và công tâm.
    Hãy chấm điểm câu trả lời của học sinh cho câu hỏi sau:
    
    Câu hỏi: "${question.text}"
    Bối cảnh/Chủ đề: ${question.aiPromptContext || 'Tin học THCS'}
    
    Câu trả lời của học sinh: "${studentAnswer}"
    
    Yêu cầu đầu ra (JSON):
    - score: Điểm số trên thang 10 (số nguyên).
    - feedback: Nhận xét ngắn gọn về ưu/nhược điểm của câu trả lời (tiếng Việt).
    - suggestion: Gợi ý cách trả lời tốt hơn hoặc bổ sung kiến thức còn thiếu (tiếng Việt).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.INTEGER },
            feedback: { type: Type.STRING },
            suggestion: { type: Type.STRING },
          },
          required: ["score", "feedback", "suggestion"],
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const result = JSON.parse(text) as EssayFeedback;
    return result;

  } catch (error) {
    console.error("Error grading essay:", error);
    return {
      score: 0,
      feedback: "Có lỗi xảy ra khi chấm điểm. Vui lòng thử lại.",
      suggestion: "Hãy kiểm tra lại kết nối mạng."
    };
  }
};

export const getHintForQuestion = async (question: Question): Promise<string> => {
  if (!process.env.API_KEY) return "Chức năng gợi ý cần API Key.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Hãy đưa ra một gợi ý ngắn gọn (không tiết lộ đáp án trực tiếp) cho câu hỏi trắc nghiệm này để giúp học sinh lớp ${question.grade} tự suy luận ra đáp án. Câu hỏi: "${question.text}". Các lựa chọn: ${question.options?.join(', ')}. Ngôn ngữ: Tiếng Việt.`,
    });
    return response.text || "Không có gợi ý.";
  } catch (e) {
    return "Không thể tải gợi ý lúc này.";
  }
};

export const getSampleEssayAnswer = async (question: Question): Promise<string> => {
  if (!process.env.API_KEY) return "Chức năng AI cần API Key.";

  try {
    const prompt = `
      Bạn là một giáo viên Tin học giỏi. Hãy đưa ra một CÂU TRẢ LỜI MẪU hoàn chỉnh, ngắn gọn và dễ hiểu cho câu hỏi tự luận sau, phù hợp với trình độ học sinh ${question.grade}.
      
      Câu hỏi: "${question.text}"
      Ngữ cảnh: ${question.aiPromptContext || 'Kiến thức phổ thông'}
      
      Yêu cầu: Chỉ đưa ra nội dung câu trả lời, không cần lời dẫn.
    `;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Không thể tạo câu trả lời mẫu lúc này.";
  } catch (e) {
    console.error(e);
    return "Đang gặp sự cố kết nối với AI.";
  }
};