"use client";

import "@blocknote/core/fonts/inter.css";
import {
  DefaultReactSuggestionItem,
  getDefaultReactSlashMenuItems,
  SuggestionMenuController,
  SuggestionMenuProps,
  useCreateBlockNote,
} from "@blocknote/react";
import { BlockNoteView } from "@blocknote/shadcn";
import {
  BlockNoteEditor,
  filterSuggestionItems,
  insertOrUpdateBlock,
  PartialBlock,
} from "@blocknote/core";
import "@blocknote/shadcn/style.css";
import { useTheme } from "next-themes";
import { LinkIcon, Globe2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "./ui/dropdown-menu";
import React, { useState, useRef } from "react";

// Custom Slash Menu item to insert a block after the current one.
const insertHelloWorldItem = (editor: BlockNoteEditor) => ({
  title: "Insert Hello World",
  onItemClick: () =>
    insertOrUpdateBlock(editor, {
      type: "paragraph",
      content: [{ type: "text", text: "Hello World", styles: { bold: true } }],
    }),
  aliases: ["helloworld", "hw"],
  group: "Other",
  icon: <LinkIcon size={18} />,
  subtext: "Used to insert a block with 'Hello World' below.",
});

// Custom Slash Menu item to trigger dropdown menu
const generateFromUrlItem = (openDropdown: () => void) => ({
  title: "Generate from URL",
  onItemClick: openDropdown,
  aliases: ["generate", "url", "web"],
  group: "Other",
  icon: <Globe2 size={18} />,
  subtext: "Import markdown from a web page URL.",
});

// List containing all default Slash Menu Items, as well as our custom ones.
const getCustomSlashMenuItems = (
  editor: BlockNoteEditor,
  openDropdown: () => void
): DefaultReactSuggestionItem[] => [
  ...getDefaultReactSlashMenuItems(editor),
  insertHelloWorldItem(editor),
  generateFromUrlItem(openDropdown),
];

interface EditorProps {
  onChange: (value: string) => void;
  initialContent?: string | null;
  editable?: boolean;
}

const Editor = ({ onChange, initialContent, editable }: EditorProps) => {
  const { resolvedTheme } = useTheme();
  const editor = useCreateBlockNote({
    initialContent: initialContent
      ? (JSON.parse(initialContent) as PartialBlock[])
      : undefined,
  });

  // State for dropdown menu
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownTriggerRef = useRef<HTMLButtonElement>(null);
  const [urlInput, setUrlInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Handler to fetch markdown and set editor content
  const handleGenerate = async () => {
    if (!urlInput) return;
    setLoading(true);
    setError(null);
    try {
      const payload = { url: urlInput };
      const res = await fetch(`/api/py/extract`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "supersecret",
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to fetch content");
      const data = await res.json();
      const markdown = data.markdown;
      const blocks = await editor.tryParseMarkdownToBlocks(markdown);
      editor.replaceBlocks(editor.document, blocks);
      setShowDropdown(false);
      setUrlInput("");
    } catch (err: any) {
      setError(err.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  // Handle Enter key in input
  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleGenerate();
    }
    if (e.key === "Escape") {
      setShowDropdown(false);
      setUrlInput("");
      setError(null);
    }
  };

  // Handler to open dropdown
  const openDropdown = () => {
    setShowDropdown(true);
    setUrlInput("");
    setError(null);
    setTimeout(() => {
      dropdownTriggerRef.current?.focus();
    }, 0);
  };

  return (
    <div className="relative">
      <BlockNoteView
        editor={editor}
        editable={editable}
        theme={resolvedTheme === "dark" ? "dark" : "light"}
        onChange={() => {
          onChange(JSON.stringify(editor.document, null, 2));
        }}
      >
        <SuggestionMenuController
          triggerCharacter={"/"}
          getItems={async (query: string) =>
            filterSuggestionItems(
              getCustomSlashMenuItems(editor, openDropdown),
              query
            )
          }
        />
      </BlockNoteView>
      {/* Dropdown menu for URL input */}
      <DropdownMenu open={showDropdown} onOpenChange={setShowDropdown}>
        <DropdownMenuTrigger asChild>
          <button
            ref={dropdownTriggerRef}
            style={{
              position: "absolute",
              left: "50%",
              top: "30%",
              zIndex: 100,
            }}
            className="hidden"
            tabIndex={-1}
            aria-label="Open generate from url dropdown"
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="center" className="min-w-[320px]">
          <div className="flex flex-col gap-2 p-2">
            <h2 className="text-base font-semibold">Generate from Web URL</h2>
            <input
              type="text"
              className="w-full border rounded px-3 py-2 dark:bg-zinc-800 dark:text-white"
              placeholder="Enter web page URL..."
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              onKeyDown={handleInputKeyDown}
              disabled={loading}
              autoFocus
            />
            {error && <div className="text-red-500 text-sm">{error}</div>}
            <div className="flex gap-2 justify-end">
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                onClick={handleGenerate}
                disabled={loading || !urlInput}
              >
                {loading ? "Generating..." : "Generate"}
              </button>
              <button
                className="px-4 py-2 bg-gray-200 dark:bg-zinc-700 rounded hover:bg-gray-300 dark:hover:bg-zinc-600"
                onClick={() => setShowDropdown(false)}
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default Editor;
