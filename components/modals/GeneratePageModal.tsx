"use client";

import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import { ComponentRef, useRef, useState } from "react";
import { DialogTitle } from "@radix-ui/react-dialog";
import { useGeneratePage } from "@/lib/hooks/useGeneratePage";
import TextareaAutosize from "react-textarea-autosize";
import { Button } from "../ui/button";

const GeneratePageModal = () => {
  const inputRef = useRef<ComponentRef<"textarea">>(null);
  const state = useGeneratePage();
  const [file, setFile] = useState<File>();

  const [text, setText] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onClose = () => {
    // setFile(undefined);
    setIsSubmitting(false);
    state.onClose();
  };

  const onOpenChange = (open: boolean) => {
    if (!open) {
      setText("");
      setIsSubmitting(false);
      state.onClose();
    }
  };

  const onChange = (selectedFile?: File) => {
    // setFile(selectedFile);
    // if (selectedFile) {
    //   setIsSubmitting(true);
    //   uploadFile({ file: selectedFile, fileName: `cover-image-${params.documentId}` }).then((res) => {
    //     if (res?.success && res.data) {
    //       const promise = update.mutateAsync({
    //         id: params.documentId as string,
    //         coverImage: res.data?.url,
    //       });
    //       toast.promise(promise, {
    //         loading: "Uploading cover image...",
    //         success: "Cover image added",
    //         error: "Failed to upload cover image.",
    //       });
    //     } else {
    //       console.error(res.message);
    //       toast.error("Failed to upload image");
    //     }
    //   }).finally(() => {
    //     onClose();
    //   })
    // }
  };

  const onInput = (value: string) => {
    setText(value);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
    }
  };

  const onGenerate = async () => {
    // Placeholder for generate functionality
    // console.log("Generate button clicked");
    const baseUrl = "http://localhost:3000";

    setIsSubmitting(true);

    try {
      const payload = { url: text };
      const response = await fetch(`${baseUrl}/api/py/extract`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "supersecret",
        },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }

      // console.log(await response.json());
      const responseJson = await response.json();
      const mdPage = responseJson["markdown"];

      // const blocks = await editor.tryParseMarkdownToBlocks(mdPage);
      // editor.replaceBlocks(editor.document, blocks);
      // return role;
    } catch (error) {
      console.error("Error fetching data:", error);
      return null;
    }
    setIsSubmitting(false);
  };

  return (
    <Dialog open={state.isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader className="border-b pb-3">
          <DialogTitle hidden />
          <h2 className="text-center text-lg font-medium">
            Generate Page from URL
          </h2>
        </DialogHeader>
        <div className="pl-[54px] group relative flex-row flex-1 w-full mb-8 gap-x-4 flex items-center">
          <TextareaAutosize
            ref={inputRef}
            onKeyDown={onKeyDown}
            value={text}
            onChange={(e) => onInput(e.target.value)}
            className="px-2 py-3 text-lg break-words text-[#3F3F3F] dark:text-[#CFCFCF] flex-1 border-1 border-ring"
          />

          <Button onClick={() => onGenerate()}>Generate</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default GeneratePageModal;
