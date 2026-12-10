import React from "react";
import DrawBoard from "../../assets/draw.png";
import Codepage from "../../assets/codepage.png";
import GridPattern from "./GridPattern";
import { PiChatFill } from "react-icons/pi";
import { LuSendHorizonal } from "react-icons/lu";

const BentoGrid = () => {
  return (
    <div className="relative">
      <div className="mx-auto max-w-screen-2xl px-4 md:px-8">
        <div className="flex items-center justify-between gap-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 lg:text-3xl dark:text-white">
            Features
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Card 1: Join Room */}
          <div className="group relative flex flex-col justify-between min-h-[390px] md:h-[410px] border border-neutral-700/80 hover:border-neutral-500/80 transition-colors overflow-hidden rounded-2xl bg-neutral-950">
            <div className="relative flex-1 min-h-0 overflow-hidden flex items-center justify-center p-4 pb-2">
              <GridPattern />
              <div className="relative z-[1] w-full max-w-[290px] rounded-xl border border-neutral-700/80 bg-neutral-900/95 p-4 shadow-2xl transition duration-300 group-hover:scale-[1.03]">
                <div className="text-base font-bold text-white leading-tight">
                  Join Room
                </div>
                <div className="text-[11px] text-zinc-400 mb-3">
                  Join room and code together
                </div>
                <div className="space-y-2">
                  <div className="rounded-lg border border-zinc-700 bg-zinc-800/80 px-2.5 py-1.5">
                    <div className="text-[9px] text-zinc-400">Room Id</div>
                    <div className="text-xs text-zinc-200 truncate">
                      devroom-42a9-collab
                    </div>
                  </div>
                  <div className="rounded-lg border border-zinc-700 bg-zinc-800/80 px-2.5 py-1.5">
                    <div className="text-[9px] text-zinc-400">Username</div>
                    <div className="text-xs text-zinc-200">Rajit</div>
                  </div>
                  <div className="rounded-lg border border-emerald-500/80 bg-emerald-500/10 py-1.5 text-center text-xs font-medium text-emerald-400">
                    Join Room
                  </div>
                  <div className="text-[10px] text-zinc-400 pt-0.5">
                    Don&apos;t have an invite?{" "}
                    <span className="text-blue-500">Create a new room</span>
                  </div>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-neutral-950 to-transparent z-[2]" />
            </div>

            <div className="relative z-10 shrink-0 px-5 pb-5 pt-2 bg-neutral-950">
              <h3 className="font-semibold text-lg text-white mb-1">
                Join Room and Start Collaborating
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Create or join a room to start coding and collaborating in
                real-time. Instantly share your workspace with others.
              </p>
            </div>
          </div>

          {/* Card 2: Drawing Board */}
          <div className="group relative flex flex-col justify-between min-h-[390px] md:h-[410px] md:col-span-2 border border-neutral-700/80 hover:border-neutral-500/80 transition-colors overflow-hidden rounded-2xl bg-neutral-950 shadow-lg">
            <div className="relative flex-1 min-h-0 overflow-hidden">
              <GridPattern />
              <img
                src={DrawBoard}
                loading="lazy"
                alt="Drawing board overlay preview"
                className="absolute top-4 right-4 left-6 h-[105%] w-auto max-w-none object-cover object-left-top rounded-lg z-[1] transition duration-300 group-hover:scale-[1.02]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-neutral-950 to-transparent z-[2]" />
            </div>

            <div className="relative z-10 shrink-0 px-5 pb-5 pt-2 bg-neutral-950">
              <h3 className="font-semibold text-lg text-white mb-1">
                Drawing Board and Code Overlay
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Enhance your collaboration with a drawing board that overlays on
                your code. Illustrate concepts, plan architecture, and annotate
                directly on the code.
              </p>
            </div>
          </div>

          {/* Card 3: Collaborative Coding */}
          <div className="group relative flex flex-col justify-between min-h-[390px] md:h-[410px] md:col-span-2 border border-neutral-700/80 hover:border-neutral-500/80 transition-colors overflow-hidden rounded-2xl bg-neutral-950 shadow-lg">
            <div className="relative flex-1 min-h-0 overflow-hidden">
              <GridPattern />
              <img
                src={Codepage}
                loading="lazy"
                alt="Collaborative editor window preview"
                className="absolute top-4 left-4 h-[105%] w-auto rounded-lg z-[1] transition duration-300 group-hover:scale-[1.02]"
              />
              <img
                src={Codepage}
                loading="lazy"
                alt="Synced collaborator window preview"
                className="hidden sm:block absolute top-10 left-36 h-[105%] w-auto rounded-lg z-[1] transition duration-300 group-hover:scale-[1.02]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-neutral-950 to-transparent z-[2]" />
            </div>

            <div className="relative z-10 shrink-0 px-5 pb-5 pt-2 bg-neutral-950">
              <h3 className="font-semibold text-lg text-white mb-1">
                Collaborative Coding
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Work on code together with features that support real-time
                edits, syntax highlighting, and live execution. Perfect for pair
                programming and team projects.
              </p>
            </div>
          </div>

          {/* Card 4: Live Chat */}
          <div className="group relative flex flex-col justify-between min-h-[390px] md:h-[410px] border border-neutral-700/80 hover:border-neutral-500/80 transition-colors overflow-hidden rounded-2xl bg-neutral-950 shadow-lg">
            <div className="relative flex-1 min-h-0 overflow-hidden flex items-center justify-center p-4 pb-2">
              <GridPattern />
              <div className="relative z-[1] w-full max-w-[300px] rounded-xl border border-zinc-700 bg-neutral-900/95 shadow-2xl overflow-hidden transition duration-300 group-hover:scale-[1.03]">
                <div className="px-3.5 py-2.5 border-b border-zinc-700 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <PiChatFill className="text-secondary" size={16} />
                    <span className="text-xs font-semibold text-white">
                      Room Chat
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-md bg-secondary/20 border border-secondary/40 px-2 py-0.5 text-[10px] font-medium text-secondary-300">
                    <PiChatFill size={10} />
                    Chat
                  </span>
                </div>

                <div className="p-3 space-y-2.5">
                  <div className="flex items-start gap-2">
                    <div className="h-6 w-6 rounded-full bg-zinc-700 text-[10px] font-semibold text-white flex items-center justify-center shrink-0">
                      R
                    </div>
                    <div>
                      <div className="text-[10px] text-zinc-400 mb-0.5">Ram</div>
                      <div className="rounded-xl rounded-tl-sm bg-zinc-800 border border-zinc-700 px-2.5 py-1.5 text-xs text-zinc-100">
                        Hey Rajit! Ready to code?
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 flex-row-reverse">
                    <div className="h-6 w-6 rounded-full bg-secondary/40 text-[10px] font-semibold text-white flex items-center justify-center shrink-0">
                      R
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="text-[10px] text-zinc-400 mb-0.5">
                        Rajit
                      </div>
                      <div className="rounded-xl rounded-tr-sm bg-secondary/30 border border-secondary/50 px-2.5 py-1.5 text-xs text-white">
                        Yes! Let&apos;s run it now.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-3 py-2 border-t border-zinc-700 flex items-center justify-between gap-2 bg-neutral-900">
                  <span className="text-[11px] text-zinc-500">
                    Type a message...
                  </span>
                  <div className="h-6 w-6 rounded-md bg-secondary/25 text-secondary-300 flex items-center justify-center">
                    <LuSendHorizonal size={12} />
                  </div>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-neutral-950 to-transparent z-[2]" />
            </div>

            <div className="relative z-10 shrink-0 px-5 pb-5 pt-2 bg-neutral-950">
              <h3 className="font-semibold text-lg text-white mb-1">
                Live Chat
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Use the built-in chat sidebar to communicate with your team
                while coding. Discuss, troubleshoot, and plan together without
                leaving the editor.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BentoGrid;
