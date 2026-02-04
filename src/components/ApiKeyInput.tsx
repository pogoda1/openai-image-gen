"use client";

import { useState } from "react";

interface ApiKeyInputProps {
  onSave: (key: string) => void;
  currentKey?: string;
  onClear?: () => void;
}

export function ApiKeyInput({ onSave, currentKey, onClear }: ApiKeyInputProps) {
  const [key, setKey] = useState(currentKey || "");
  const [showKey, setShowKey] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (key.trim()) {
      onSave(key.trim());
    }
  };

  const maskedKey = currentKey
    ? `${currentKey.slice(0, 7)}...${currentKey.slice(-4)}`
    : "";

  if (currentKey) {
    return (
      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400">API Key</p>
            <p className="font-mono text-green-400">{maskedKey}</p>
          </div>
          <button
            onClick={onClear}
            className="px-3 py-1 text-sm bg-red-600 hover:bg-red-700 rounded transition-colors"
          >
            Remove
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="apiKey" className="block text-sm font-medium mb-2">
          OpenAI API Key
        </label>
        <div className="relative">
          <input
            type={showKey ? "text" : "password"}
            id="apiKey"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="sk-..."
            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          />
          <button
            type="button"
            onClick={() => setShowKey(!showKey)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
          >
            {showKey ? "Hide" : "Show"}
          </button>
        </div>
        <p className="mt-2 text-xs text-gray-500">
          Your API key is stored locally in your browser and never sent to our
          servers.
        </p>
      </div>
      <button
        type="submit"
        disabled={!key.trim()}
        className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed rounded-lg transition-colors"
      >
        Save API Key
      </button>
    </form>
  );
}
