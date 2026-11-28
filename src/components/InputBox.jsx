import { useAuth } from "@pollinations/sdk/react";
import { useState } from "react";
import { toast } from "sonner";
import { generateOppositePrompt } from "../oppositePrompt.js";

export default function InputBox({
    setOppositePrompt,
    setMedia,
    setIsGenerating,
    isGenerating,
}) {
    const { apiKey, isHydrated, login } = useAuth();
    const [prompt, setPrompt] = useState("");
    const charLimit = 200;

    const handleGenerate = async (e) => {
        e.preventDefault();
        if (!apiKey) {
            login();
            return;
        }
        const trimmed = prompt.trim();

        if (!trimmed) {
            toast.error("Please enter a prompt to transform.");
            return;
        }
        if (trimmed.length > charLimit) {
            toast.error(`Prompt too long. Max ${charLimit} characters.`);
            return;
        }

        setIsGenerating(true);
        setOppositePrompt("");
        setMedia(null);

        try {
            const result = await generateOppositePrompt(trimmed, apiKey);
            setOppositePrompt(result.prompt);
            setMedia(result.media ?? null);
            if (!result.media) toast.error("The agent returned a prompt without a visual.");
        } catch (error) {
            toast.error(error.message || "Failed to generate.");
        } finally {
            setIsGenerating(false);
        }
    };

    const handleClear = () => {
        setPrompt("");
        setOppositePrompt("");
        setMedia(null);
    };

    const remaining = Math.max(0, charLimit - prompt.length);

    return (
        <form
            onSubmit={handleGenerate}
            className="w-full flex flex-col gap-3 sm:gap-4"
            aria-label="Opposite Prompt Generator form"
        >
            <div className="w-full">
                <label
                    htmlFor="prompt"
                    className="block text-sm font-medium mb-2 text-purple-200/90"
                >
                    Enter your image prompt
                </label>
                <div className="relative">
                    <textarea
                        id="prompt"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="e.g., A happy puppy playing in a sunny park"
                        aria-label="Prompt input"
                        disabled={!apiKey || isGenerating}
                        className="w-full resize-y min-h-28 p-4 rounded-2xl text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white/95 backdrop-blur-sm shadow-lg"
                        maxLength={charLimit + 50}
                    />
                    <div className="pointer-events-none absolute bottom-2 right-3 text-xs text-gray-500/80">
                        {remaining} left
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <button
                    type="submit"
                    disabled={!isHydrated || isGenerating}
                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 disabled:from-pink-500/50 disabled:to-purple-600/50 px-5 sm:px-6 py-3 rounded-2xl font-semibold transition-all duration-300 shadow-lg disabled:cursor-not-allowed"
                >
                    {isGenerating ? (
                        <>
                            <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            <span>
                                Generating opposite…
                            </span>
                        </>
                    ) : (
                        <>
                            <span>{apiKey ? "Generate Opposite" : "Connect with Pollinations Pay"}</span>
                            <span aria-hidden>🎭</span>
                        </>
                    )}
                </button>

                <button
                    type="button"
                    onClick={handleClear}
                    disabled={
                        isGenerating || !prompt
                    }
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-medium bg-white/10 hover:bg-white/15 border border-white/15 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                >
                    Clear
                </button>

                <div className="ml-auto text-xs text-white/70">
                    Tip: Press Enter to generate
                </div>
            </div>
        </form>
    );
}
