import { useEffect, useRef } from 'react';
import { startGame } from './game/engine';

const Kbd = ({ children }: { children: React.ReactNode }) => (
  <kbd className="ml-1 px-1 rounded border border-cyan-400/40 text-cyan-300">{children}</kbd>
);

export default function App() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stop = startGame(host.current!);
    return stop;
  }, []);

  return (
    <>
      <div ref={host} className="fixed inset-0" />
      <div id="vignette" />
      <div id="flash" />

      {/* HUD */}
      <div id="hud" className="hud fixed inset-0 pointer-events-none select-none text-cyan-50">
        {/* top-left: title + score */}
        <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
          <div className="font-black text-xl sm:text-2xl tracking-widest text-cyan-300">DREAMLIFE</div>
          <div className="text-[10px] sm:text-xs text-fuchsia-300 opacity-90">EDENFALL METROPOLIS // RIGHT-HAND DRIVE</div>
          <div className="glass mt-3 px-4 py-3 min-w-[190px]">
            <div className="text-[10px] opacity-70">SCORE</div>
            <div id="score" className="text-2xl sm:text-3xl font-black text-white">0</div>
            <div className="flex justify-between gap-6 mt-1 text-[10px] opacity-80">
              <span>BEST <b id="best" className="text-amber-300">0</b></span>
              <span>DIST <b id="dist" className="text-cyan-300">0.0</b> KM</span>
            </div>
          </div>
        </div>

        {/* top-right: time + weather */}
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex flex-col gap-2 items-end">
          <div id="timeChip" className="chip glass px-4 py-2 w-[210px]" title="Press T to skip to the next phase">
            <div className="flex items-center justify-between text-xs">
              <span className="opacity-70">TIME <Kbd>T</Kbd></span>
              <span id="timeLabel" className="font-black text-sm">☀ DAY</span>
            </div>
            <div
              className="relative mt-2 h-1.5 rounded-full overflow-hidden"
              style={{ background: 'linear-gradient(90deg,#38bdf8 0%,#38bdf8 18%,#f97316 40%,#311042 50%,#040814 62%,#040814 86%,#38bdf8 100%)' }}
            >
              <div id="timeMark" className="absolute top-[-2px] h-[10px] w-[3px] bg-white rounded shadow-[0_0_8px_#fff]" style={{ left: '0%' }} />
            </div>
          </div>
          <div id="wxChip" className="chip glass px-4 py-2 w-[210px]" title="Press R to change the weather">
            <div className="flex items-center justify-between text-xs">
              <span className="opacity-70">WEATHER <Kbd>R</Kbd></span>
              <span id="wxLabel" className="font-black text-sm">☀ CLEAR</span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-slate-700/60 overflow-hidden">
              <div id="wxBar" className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-blue-500" style={{ width: '0%' }} />
            </div>
          </div>

          {/* minimap / radar */}
          <div className="mt-1 flex flex-col items-center">
            <div className="minimap-wrap">
              <canvas id="minimap" style={{ width: 184, height: 184 }} />
              <div className="minimap-ring" />
            </div>
            <div id="locLabel" className="mt-1 text-[10px] tracking-widest text-cyan-200/90">—</div>
            <div className="text-[9px] opacity-60 flex gap-3 mt-0.5">
              <span><i className="inline-block w-2 h-2 rounded-sm bg-rose-400 mr-1" />TRAFFIC</span>
              <span><i className="inline-block w-2 h-2 rounded-sm bg-amber-400 mr-1" />SLIP</span>
            </div>
          </div>
        </div>

        {/* toast */}
        <div id="toast" className="absolute top-20 left-1/2 -translate-x-1/2 text-sm sm:text-base text-white glass px-5 py-2 opacity-0">—</div>

        {/* combo */}
        <div className="absolute top-[22%] left-1/2 -translate-x-1/2 text-center">
          <div className="text-[10px] opacity-70">NEAR-MISS COMBO</div>
          <div id="combo" className="text-4xl sm:text-5xl font-black text-fuchsia-400" style={{ textShadow: '0 0 18px rgba(255,43,214,.7)' }}>x0</div>
          <div className="mt-1 h-1 w-40 mx-auto bg-slate-700/50 rounded overflow-hidden">
            <div id="comboBar" className="h-full bg-fuchsia-400" style={{ width: '0%' }} />
          </div>
          <div id="popups" className="relative h-0" />
        </div>

        {/* bottom-left gauge */}
        <div className="absolute bottom-5 left-4 sm:bottom-6 sm:left-6 glass px-5 py-3 flex items-end gap-5">
          <div className="text-center"><div className="text-[10px] opacity-70">GEAR</div><div id="gear" className="text-3xl font-black text-amber-300">N</div></div>
          <div className="text-center"><div id="speed" className="text-5xl sm:text-6xl font-black text-white leading-none">0</div><div className="text-[10px] opacity-70">KM/H</div></div>
          <div className="text-center"><div className="text-[10px] opacity-70">CAM</div><div id="camMode" className="text-sm font-bold text-cyan-300">CHASE</div></div>
        </div>

        {/* bottom-right controls */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[10px] sm:text-[11px] opacity-80 text-center leading-5 hidden lg:block">
          W/↑ THROTTLE &nbsp; S/↓ BRAKE · REVERSE<br />
          A/D ←/→ STEER &nbsp; <span className="text-fuchsia-300">SPACE HANDBRAKE DRIFT</span><br />
          C CAMERA &nbsp; M MUTE &nbsp; V RESET TO LANE<br />
          <span className="text-cyan-300">T TIME OF DAY</span> &nbsp; <span className="text-cyan-300">R WEATHER</span>
        </div>
      </div>

      {/* start overlay */}
      <div id="start" className="hud">
        <div className="text-fuchsia-300 text-xs sm:text-sm mb-3">EDENFALL METROPOLIS // WET MIDNIGHT CRUISE</div>
        <div className="title">DREAMLIFE</div>
        <div className="mt-4 text-xs sm:text-sm text-cyan-200">OPEN-WORLD SKYSCRAPER CITY · KEEP RIGHT · TAKE THE SLIP ROADS</div>
        <div id="startPrompt" className="mt-10 text-lg sm:text-xl font-black text-amber-300">GENERATING CITY…</div>
        <div className="mt-6 text-[11px] sm:text-xs opacity-75 leading-6 normal-case px-6">
          WASD / ARROWS drive · S when stopped = reverse · SPACE handbrake drift<br />
          C camera · M mute · V reset to lane · T time of day · R weather<br />
          Engine audio is synthesized live — turn your sound on.
        </div>
      </div>
    </>
  );
}
