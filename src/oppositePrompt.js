export const OPPOSITE_PROMPT_AGENT = "community/pollinations-ai/opposite-prompt";

// Agent calls inherit the visitor's model restrictions for their internal requests.
export const OPPOSITE_PROMPT_MODELS = [
    OPPOSITE_PROMPT_AGENT,
    "z-ai/glm-5.3-flash",
    "tongyi-mai/z-image-turbo",
    "alibaba/wan-2.2-fast",
    "hotshotco/hotshot-xl",
    "ideogram-ai/ideogram-vector-1",
];

export function readOppositePrompt(response) {
    const output = response.output ?? [];
    const text = output
        .filter((item) => item.type === "message" && item.role === "assistant")
        .flatMap((item) => item.content ?? [])
        .filter((part) => part.type === "output_text")
        .map((part) => part.text)
        .join("\n");
    const prompt = /^\s*(?:\*\*)?Opposite:(?:\*\*)?[ \t]*(.+)$/im.exec(text)?.[1]?.trim();
    if (!prompt) throw new Error("The agent did not return an opposite prompt.");

    const visual = output.find(
        (item) =>
            item.type === "function_call" &&
            ["mcp__pollinations__generateImage", "mcp__pollinations__generateVideo"].includes(item.name),
    );
    const result = output.find(
        (item) => item.type === "function_call_output" && item.call_id === visual?.call_id,
    );
    if (!result) return { prompt };

    const resultText = typeof result.output === "string"
        ? result.output
        : result.output.filter((part) => part.type === "input_text").map((part) => part.text).join("");
    const payload = JSON.parse(resultText);
    if (payload.isError) return { prompt };
    const resource = payload.content?.find((part) => part.type === "resource_link");
    if (!resource) return { prompt };

    const url = new URL(resource.uri);
    const type = resource.mimeType ??
        (visual.name.endsWith("generateVideo") ? "video/mp4" : "image/jpeg");
    if (url.origin !== "https://media.pollinations.ai" || !/^(image|video)\//.test(type)) {
        return { prompt };
    }
    return { prompt, media: { url: url.href, type } };
}

export async function generateOppositePrompt(prompt, apiKey) {
    const response = await fetch("https://gen.pollinations.ai/v1/responses", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ model: OPPOSITE_PROMPT_AGENT, input: prompt, store: false }),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || !data || data.error) {
        if (response.status === 404) {
            throw new Error("The Opposite Prompt agent is currently unavailable.");
        }
        throw new Error(data?.error?.message ?? "The Opposite Prompt request failed.");
    }
    return readOppositePrompt(data);
}
