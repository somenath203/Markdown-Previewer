'use client';
import { useState } from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw';

const Page = () => {

  const [text, setText] = useState();

  return (
    <div className="min-h-screen flex flex-col justify-center items-center gap-8 px-4 py-10">
      <p className="text-2xl lg:text-3xl font-semibold tracking-tight text-center">Markdown Previewer</p>

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="min-w-0 h-96 lg:h-[32rem] flex flex-col overflow-hidden rounded-xl border border-slate-500/30 shadow-sm transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
          <p className="border-b border-slate-500/30 px-4 py-3 text-sm font-medium">Markdown</p>
          <textarea
            className="flex-1 w-full resize-none overflow-auto bg-transparent p-4 font-mono text-sm leading-relaxed outline-none placeholder:opacity-50"
            placeholder="enter your markdown here"
            onChange={(e) => setText(e.target.value)}
          ></textarea>
        </div>

        <div className="min-w-0 h-96 lg:h-[32rem] flex flex-col overflow-hidden rounded-xl border border-slate-500/30 shadow-sm">
          <p className="border-b border-slate-500/30 px-4 py-3 text-sm font-medium">Preview</p>
          <div className="flex-1 min-h-0 overflow-auto p-4 break-words">
            {!text ? (
              <span className="text-sm opacity-50">your markdown preview will be visible here</span>
            ) : (
              <Markdown className="markdown" remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>{text}</Markdown>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Page;
