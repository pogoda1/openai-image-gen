"use client";

import { useApiKey } from "@/hooks/useApiKey";
import { ApiKeyInput } from "@/components/ApiKeyInput";
import { ImageGenerator } from "@/components/ImageGenerator";

export default function Home() {
  const { apiKey, setApiKey, clearApiKey, isLoaded, hasApiKey } = useApiKey();

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            AI Image Generator
          </h1>
          <p className="mt-2 text-gray-400">
            Generate images using OpenAI DALL-E 3
          </p>
        </header>

        <div className="space-y-8">
          <section>
            <h2 className="text-lg font-medium mb-4">Settings</h2>
            <ApiKeyInput
              onSave={setApiKey}
              currentKey={hasApiKey ? apiKey : undefined}
              onClear={clearApiKey}
            />
          </section>

          {hasApiKey && (
            <section>
              <h2 className="text-lg font-medium mb-4">Generate</h2>
              <ImageGenerator apiKey={apiKey} />
            </section>
          )}

          {!hasApiKey && (
            <div className="text-center py-12 text-gray-500">
              <p>Enter your OpenAI API key to start generating images.</p>
              <p className="mt-2 text-sm">
                Get your API key at{" "}
                <a
                  href="https://platform.openai.com/api-keys"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  platform.openai.com/api-keys
                </a>
              </p>
            </div>
          )}
        </div>

        <footer className="mt-16 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>
            Powered by{" "}
            <a
              href="https://openai.com/dall-e-3"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              DALL-E 3
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}
