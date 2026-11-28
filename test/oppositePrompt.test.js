import assert from "node:assert/strict";
import test from "node:test";
import { readOppositePrompt } from "../src/oppositePrompt.js";

const message = {
    type: "message",
    role: "assistant",
    content: [{ type: "output_text", text: "Opposite: A cat in a snowy forest" }],
};
const call = {
    type: "function_call",
    call_id: "call-1",
    name: "mcp__pollinations__generateImage",
};
const imageUrl = "https://media.pollinations.ai/generated-image";
const toolResult = (uri, mimeType) => ({
    type: "function_call_output",
    call_id: "call-1",
    output: [{
        type: "input_text",
        text: JSON.stringify({ content: [{ type: "resource_link", uri, mimeType }] }),
    }],
});

test("reads the opposite prompt and the visual attached by the hosted agent", () => {
    const output = [message, call, toolResult(imageUrl, "image/jpeg")];
    assert.deepEqual(readOppositePrompt({ output }), {
        prompt: "A cat in a snowy forest",
        media: { url: imageUrl, type: "image/jpeg" },
    });
});

test("preserves the MIME type of a video returned by the same agent", () => {
    const url = "https://media.pollinations.ai/generated-video";
    const output = [
        message,
        { ...call, name: "mcp__pollinations__generateVideo" },
        toolResult(url, "video/mp4"),
    ];
    assert.deepEqual(readOppositePrompt({ output }).media, { url, type: "video/mp4" });
});

test("keeps the prompt when the tool result is missing or has an unrelated media URL", () => {
    const prompt = "A cat in a snowy forest";
    assert.deepEqual(readOppositePrompt({ output: [message, call] }), { prompt });
    assert.deepEqual(
        readOppositePrompt({ output: [message, call, toolResult("https://example.com/elsewhere", "image/jpeg")] }),
        { prompt },
    );
});
