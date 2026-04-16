"use client";

import { useRive, useStateMachineInput } from "@rive-app/react-canvas";

const STATE_MACHINE = "RiveStateMachine";

export default function RiveAnimation() {
  const { RiveComponent, rive } = useRive({
    src: "/ravas_bfs_v01_HQ.riv",
    stateMachines: STATE_MACHINE,
    autoplay: true,
  });

  const zoomInOut = useStateMachineInput(rive, STATE_MACHINE, "zoomInOut");

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-2xl">
      <div className="w-full aspect-square">
        <RiveComponent style={{ mixBlendMode: "multiply" }} />
      </div>
      <button
        className="px-6 py-2 rounded-lg bg-zinc-800 text-white dark:bg-zinc-100 dark:text-black font-medium hover:opacity-80 transition-opacity"
        onClick={() => zoomInOut?.fire()}
      >
        Zoom In/Out
      </button>
    </div>
  );
}
