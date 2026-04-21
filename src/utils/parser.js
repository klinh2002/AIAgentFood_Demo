export function parseAIResponse(text) {
    if (!text || typeof text !== "string") return null;

    try {
        const cleaned = text
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        // ❗不是 JSON 直接返回 null（关键）
        if (!cleaned.startsWith("{") && !cleaned.startsWith("[")) {
            return null;
        }

        return JSON.parse(cleaned);
    } catch (e) {
        console.warn("JSON parse failed:", e.message);
        return null;
    }
}