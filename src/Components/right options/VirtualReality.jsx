import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Cloud, ListChecks, Music, Mail, MessageSquare,
  Play, Pause, SkipBack, SkipForward, Glasses, Crosshair, X, CheckCircle
} from 'lucide-react';

const clamp = (v, min = -1, max = 1) => Math.max(min, Math.min(max, v));

const Scene = ({ widgets, head, eye = 0, cells, activeWidget, setActiveWidget, effects = true }) => (
  <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-gray-900 to-indigo-900">
    <div className="absolute inset-0 opacity-20 pointer-events-none">
      <div className="grid grid-cols-5 grid-rows-5 h-full w-full">
        {cells.map((c, i) => (
          <div
            key={i}
            className="border border-indigo-800 animate-vr-pulse"
            style={{ animationDuration: `${c.duration}s`, animationDelay: `${c.delay}s` }}
          />
        ))}
      </div>
    </div>

    <div className="no-scrollbar relative z-10 h-full overflow-y-auto p-4 pt-28 pb-28 md:p-6 md:pt-20 md:pb-28">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {widgets.map((w, i) => {
          const depth = (i % 3) + 1;
          const x = effects ? -head.x * depth * 14 + eye * depth * 10 : 0;
          const y = effects ? -head.y * depth * 10 : 0;
          const active = activeWidget === w.id;
          return (
            <div
              key={w.id}
              onClick={() => setActiveWidget(active ? null : w.id)}
              className={`cursor-pointer rounded-xl p-5 border backdrop-blur-lg text-white transition-colors duration-300
                ${active ? 'bg-white/15 border-indigo-400' : 'bg-white/5 border-indigo-800 hover:border-indigo-500 active:border-indigo-500'}`}
              style={{
                transform: `translate3d(${x}px, ${y}px, 0) scale(${active ? 1.04 : 1})`,
                transition: 'transform 0.15s ease-out, border-color 0.3s, background-color 0.3s',
              }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-indigo-600">{w.icon}</div>
                <h2 className="text-lg font-semibold">{w.title}</h2>
              </div>
              {w.content}
            </div>
          );
        })}
      </div>
    </div>
  </div>
);

const VirtualReality = () => {
  const containerRef = useRef(null);
  const headRef = useRef({ x: 0, y: 0 });

  const [isPlaying, setIsPlaying] = useState(false);
  const [activeWidget, setActiveWidget] = useState(null);
  const [head, setHead] = useState({ x: 0, y: 0 });
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [vrActive, setVrActive] = useState(false);
  const [calib, setCalib] = useState({ running: false, count: 3 });
  const [calibrated, setCalibrated] = useState(false);
  const [xrSupported, setXrSupported] = useState(false);

  const isTouch = useMemo(() => window.matchMedia('(hover: none) and (pointer: coarse)').matches, []);
  const vrEnabled = !isTouch || xrSupported;

  const cells = useMemo(
    () => Array.from({ length: 25 }, () => ({ duration: 5 + Math.random() * 10, delay: Math.random() * 5 })),
    []
  );

  const eff = { x: clamp(head.x - offset.x), y: clamp(head.y - offset.y) };

  useEffect(() => {
    const xr = navigator.xr;
    if (!xr?.isSessionSupported) return undefined;
    let cancelled = false;
    const check = () =>
      xr.isSessionSupported('immersive-vr')
        .then((ok) => !cancelled && setXrSupported(ok))
        .catch(() => !cancelled && setXrSupported(false));
    check();
    xr.addEventListener?.('devicechange', check);
    return () => {
      cancelled = true;
      xr.removeEventListener?.('devicechange', check);
    };
  }, []);

  useEffect(() => {
    const update = (p) => { headRef.current = p; setHead(p); };
    if (!vrEnabled) {
      update({ x: 0, y: 0 });
      return undefined;
    }

    const onMouse = (e) => {
      const r = containerRef.current?.getBoundingClientRect();
      if (!r) return;
      update({
        x: clamp(((e.clientX - r.left) / r.width - 0.5) * 2),
        y: clamp(((e.clientY - r.top) / r.height - 0.5) * 2),
      });
    };
    const onTilt = (e) => {
      if (e.gamma == null || e.beta == null) return;
      update({ x: clamp(e.gamma / 30), y: clamp((e.beta - 45) / 30) });
    };

    window.addEventListener('mousemove', onMouse);
    window.addEventListener('deviceorientation', onTilt);
    return () => {
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('deviceorientation', onTilt);
    };
  }, [vrEnabled]);

  useEffect(() => {
    if (!vrEnabled) {
      setVrActive(false);
      setCalib({ running: false, count: 3 });
      if (document.fullscreenElement) document.exitFullscreen?.();
    }
  }, [vrEnabled]);

  useEffect(() => {
    if (!calib.running) return;
    if (calib.count === 0) {
      setOffset({ ...headRef.current });
      setCalibrated(true);
      setCalib({ running: false, count: 3 });
      return;
    }
    const t = setTimeout(() => setCalib((c) => ({ ...c, count: c.count - 1 })), 1000);
    return () => clearTimeout(t);
  }, [calib]);

  useEffect(() => {
    const onFs = () => { if (!document.fullscreenElement) setVrActive(false); };
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const enterVR = useCallback(async () => {
    try {
      if (typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission) {
        await DeviceOrientationEvent.requestPermission();
      }
    } catch (_) { }
    try { await containerRef.current?.requestFullscreen?.(); } catch (_) {}
    try { await window.screen.orientation?.lock?.('landscape'); } catch (_) {}
    setVrActive(true);
  }, []);

  const exitVR = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    setVrActive(false);
  }, []);

  const startCalibration = () => setCalib({ running: true, count: 3 });

  const widgets = [
    {
      id: 'weather', icon: <Cloud className="h-6 w-6" />, title: 'Weather',
      content: (
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-3xl font-bold">28°C</h3>
            <p className="text-indigo-200">Cloudy</p>
          </div>
          <div className="text-4xl">⛅</div>
        </div>
      ),
    },
    {
      id: 'todo', icon: <ListChecks className="h-6 w-6" />, title: 'To Do',
      content: (
        <ul className="space-y-2">
          {['Buy groceries', 'Team meeting', 'Finish project'].map((item) => (
            <li key={item} className="flex items-center">
              <input type="checkbox" className="mr-2 h-4 w-4 rounded" onClick={(e) => e.stopPropagation()} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: 'music', icon: <Music className="h-6 w-6" />, title: 'Now Playing',
      content: (
        <div className="text-center">
          <h3 className="font-bold">Night Jazz</h3>
          <p className="text-sm text-indigo-200 mb-3">Gary Cakeman</p>
          <div className="flex justify-center gap-3" onClick={(e) => e.stopPropagation()}>
            <button className="p-2 rounded-full bg-indigo-700 hover:bg-indigo-600 active:bg-indigo-600"><SkipBack className="h-4 w-4" /></button>
            <button onClick={() => setIsPlaying((p) => !p)} className="p-2 rounded-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-500">
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button className="p-2 rounded-full bg-indigo-700 hover:bg-indigo-600 active:bg-indigo-600"><SkipForward className="h-4 w-4" /></button>
          </div>
        </div>
      ),
    },
    {
      id: 'email', icon: <Mail className="h-6 w-6" />, title: 'Emails',
      content: (
        <div className="text-center">
          <div className="text-4xl font-bold mb-1">21</div>
          <p className="text-indigo-200">Unread messages</p>
        </div>
      ),
    },
    {
      id: 'messages', icon: <MessageSquare className="h-6 w-6" />, title: 'Messages',
      content: (
        <div className="flex justify-center gap-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="relative w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center font-bold">
              U{n}
              {n === 1 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-indigo-900" />}
            </div>
          ))}
        </div>
      ),
    },
  ];

  const sceneProps = { widgets, head: eff, cells, activeWidget, setActiveWidget, effects: vrEnabled };

  return (
    <div
      ref={containerRef}
      className={`text-white overflow-hidden ${
        vrActive ? 'fixed inset-0 z-50 bg-black' : 'relative rounded-xl h-[calc(100dvh-9rem)] min-h-[560px]'
      }`}
    >

      {vrActive ? (
        <div className="flex h-full">
          <div className="w-1/2 h-full border-r border-black"><Scene {...sceneProps} eye={-1} /></div>
          <div className="w-1/2 h-full"><Scene {...sceneProps} eye={1} /></div>
        </div>
      ) : (
        <Scene {...sceneProps} />
      )}

      {!vrActive && (
        <div className="absolute top-0 inset-x-0 z-20 p-4 flex flex-wrap items-center justify-between gap-2 bg-gradient-to-b from-black/50 to-transparent">
          <h1 className="text-xl md:text-2xl font-bold">Virtual Reality Dashboard</h1>
          <div className="flex items-center gap-2 text-xs">
            {vrEnabled && (
              <span className={`px-2 py-1 rounded-full ${calibrated ? 'bg-green-500/20 text-green-300' : 'bg-yellow-500/20 text-yellow-300'}`}>
                {calibrated ? 'Calibrated' : 'Not calibrated'}
              </span>
            )}
            <span className="px-2 py-1 rounded-full bg-white/10 text-indigo-200">
              {xrSupported
                ? 'VR headset detected'
                : isTouch
                  ? 'No VR headset connected'
                  : 'No headset: using preview mode'}
            </span>
          </div>
        </div>
      )}

      {!vrEnabled && (
        <div className="absolute bottom-0 inset-x-0 z-20 px-4 pt-8 pb-4 bg-gradient-to-t from-black/70 to-transparent pointer-events-none">
          <div
            role="note"
            className="flex items-center justify-center gap-2 text-center text-sm text-indigo-100 bg-white/10 border border-indigo-700 rounded-lg px-4 py-3"
          >
            <Glasses className="h-5 w-5 flex-shrink-0 text-indigo-300" />
            Connect a VR headset to experience the VR view.
          </div>
        </div>
      )}

      {vrEnabled && !vrActive && (
        <div className="absolute bottom-0 inset-x-0 z-20 flex flex-wrap justify-center gap-3 px-4 pt-8 pb-4 bg-gradient-to-t from-black/70 to-transparent pointer-events-none [&>button]:pointer-events-auto">
          <button onClick={enterVR} className="flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base bg-indigo-600 rounded-lg hover:bg-indigo-500 active:bg-indigo-500 transition-colors">
            <Glasses className="h-5 w-5" /> Enter VR Mode
          </button>
          <button onClick={startCalibration} className="flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base bg-gray-700 rounded-lg hover:bg-gray-600 active:bg-gray-600 transition-colors">
            <Crosshair className="h-5 w-5" /> Calibrate
          </button>
        </div>
      )}

      {vrActive && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          <button onClick={startCalibration} className="flex items-center gap-1 px-3 py-1.5 text-xs bg-gray-800/80 rounded-full hover:bg-gray-700 active:bg-gray-700">
            <Crosshair className="h-3 w-3" /> Recalibrate
          </button>
          <button onClick={exitVR} className="flex items-center gap-1 px-3 py-1.5 text-xs bg-red-600/80 rounded-full hover:bg-red-600 active:bg-red-600">
            <X className="h-3 w-3" /> Exit VR
          </button>
        </div>
      )}

      {calib.running && (
        <div className="absolute inset-0 z-40 bg-black/70 flex flex-col items-center justify-center text-center px-6">
          <div className="relative w-28 h-28 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-2 border-indigo-400 animate-ping" />
            <div className="absolute inset-0 rounded-full border-2 border-indigo-300" />
            <span className="text-5xl font-bold">{calib.count}</span>
          </div>
          <p className="mt-6 text-lg font-semibold">Look straight ahead and hold still</p>
          <p className="text-sm text-indigo-200 mt-1">Your current position will be saved as the centre point.</p>
          <button onClick={() => setCalib({ running: false, count: 3 })} className="mt-5 text-sm underline text-indigo-300">Cancel</button>
        </div>
      )}

      {!vrActive && !calib.running && calibrated && (
        <div className="absolute top-16 right-4 z-20 flex items-center gap-1 text-xs text-green-300">
          <CheckCircle className="h-4 w-4" /> Centre saved
        </div>
      )}
    </div>
  );
};

export default VirtualReality;
