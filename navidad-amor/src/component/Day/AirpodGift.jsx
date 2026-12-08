import React, { useEffect, useRef, useState } from "react";

// 👉 TA PHOTO : décommente l'import et remplace null par airpods
import airpods from '../../assets/airpod.jpg';
const PHOTO = airpods;

const TARGET = 29.7; // la fréquence secrète : mets votre date (14.2 = 14 février)

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;1,400&display=swap');
.ag { font-family: 'Fraunces', Georgia, serif; background: radial-gradient(circle at 50% 35%, #342057, #0d0b24 70%); }
.ag input[type=range] { -webkit-appearance: none; appearance: none; width: 100%; height: 44px; cursor: grab;
  background: repeating-linear-gradient(90deg, #ffc9a366 0 1px, transparent 1px 10px) center / 100% 18px no-repeat; }
.ag input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 6px; height: 44px; border-radius: 3px; background: #ff6f91; box-shadow: 0 0 18px 4px #ff6f91; }
.ag input[type=range]::-moz-range-thumb { width: 6px; height: 44px; border: 0; border-radius: 3px; background: #ff6f91; box-shadow: 0 0 18px 4px #ff6f91; }
@keyframes ag-in { from { opacity: 0; transform: translateY(40px) scale(.94); filter: blur(12px); } to { opacity: 1; transform: none; filter: none; } }
@media (prefers-reduced-motion: reduce) { .ag * { animation-duration: .01s !important; } }
`;

// Des centaines de particules : chaos quand signal = 0, un cœur qui bat quand signal = 1
function Particles({ signal }) {
    const ref = useRef(null);
    const level = useRef(signal);
    level.current = signal;

    useEffect(() => {
        const c = ref.current;
        const g = c.getContext("2d");
        const dots = Array.from({ length: 700 }, (_, i) => ({
            a: (i / 700) * Math.PI * 2,
            r: 0.55 + Math.random() * 0.45,
            x: Math.random(),
            y: Math.random(),
            s: Math.random() * 6,
        }));
        let frame;
        const draw = (ms) => {
            const w = (c.width = c.offsetWidth);
            const h = (c.height = c.offsetHeight);
            const t = ms / 1000;
            const k = level.current ** 2;
            const beat = 1 + 0.06 * Math.max(0, Math.sin(t * 5)) * k;
            const size = (Math.min(w, h) / 36) * beat;
            dots.forEach((d, i) => {
                const hx = w / 2 + 16 * Math.sin(d.a) ** 3 * size * d.r;
                const hy = h / 2 - (13 * Math.cos(d.a) - 5 * Math.cos(2 * d.a) - 2 * Math.cos(3 * d.a) - Math.cos(4 * d.a)) * size * d.r;
                const nx = d.x * w + Math.sin(t + d.s) * 30;
                const ny = d.y * h + Math.cos(t * 1.3 + d.s) * 30;
                g.fillStyle = i % 3 ? "#ff6f91" : "#ffc9a3";
                g.fillRect(nx + (hx - nx) * k, ny + (hy - ny) * k, 2.5, 2.5);
            });
            frame = requestAnimationFrame(draw);
        };
        frame = requestAnimationFrame(draw);
        return () => cancelAnimationFrame(frame);
    }, []);

    return <canvas ref={ref} aria-hidden="true" className="h-full w-full" />;
}

// Grésillement de radio qui laisse place à un accord doux
function createRadio() {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    const hiss = ctx.createGain();
    const pad = ctx.createGain();
    hiss.gain.value = 0.04;
    pad.gain.value = 0;
    noise.connect(hiss).connect(ctx.destination);
    noise.start();
    [261.6, 329.6, 392, 493.9].forEach((f) => {
        const o = ctx.createOscillator();
        o.frequency.value = f;
        o.connect(pad);
        o.start();
    });
    pad.connect(ctx.destination);
    return {
        tune(s) {
            ctx.resume();
            hiss.gain.setTargetAtTime(0.04 * (1 - s), ctx.currentTime, 0.1);
            pad.gain.setTargetAtTime(0.04 * s * s, ctx.currentTime, 0.2);
        },
        fade: () => pad.gain.setTargetAtTime(0, ctx.currentTime + 3, 1.5),
        close: () => ctx.close(),
    };
}

export default function AirpodsGift() {
    const [freq, setFreq] = useState(3);
    const [open, setOpen] = useState(false);
    const radio = useRef(null);
    const signal = Math.max(0, 1 - Math.abs(freq - TARGET) / 6);
    const found = Math.abs(freq - TARGET) < 0.25;

    useEffect(() => () => radio.current?.close(), []);

    const tune = (e) => {
        const value = Number(e.target.value);
        setFreq(value);
        radio.current = radio.current || createRadio();
        radio.current.tune(Math.max(0, 1 - Math.abs(value - TARGET) / 6));
    };

    return (
        <div className="ag relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-8 text-center text-[#fff4ea]">
            <style>{CSS}</style>

            {!open ? (
                <div className="flex w-full max-w-md flex-col items-center">
                    <h2 className="text-3xl font-light sm:text-4xl">Encuentra nuestra frecuencia</h2>
                    <p className="mt-3 italic text-[#ffc9a3]">Gira el dial hasta oír mi corazón</p>
                    <div className="my-4 h-[42vh] w-full">
                        <Particles signal={found ? 1 : signal * 0.85} />
                    </div>
                    <p className="text-5xl font-light tabular-nums">
                        {freq.toFixed(1)} <span className="text-lg italic">FM</span>
                    </p>
                    <input type="range" min="0" max="30" step="0.1" value={freq} onChange={tune} aria-label="Frecuencia" className="mt-4" />
                    <button
                        type="button"
                        disabled={!found}
                        onClick={() => {
                            radio.current?.fade();
                            setOpen(true);
                        }}
                        className="mt-6 rounded-full bg-[#ff6f91] px-8 py-3 text-lg text-[#1a0f2e] transition disabled:bg-white/10 disabled:text-white/40"
                    >
                        {found ? "Escuchar mi regalo 💗" : "Buscando señal…"}
                    </button>
                </div>
            ) : (
                <div
                    className="w-full max-w-sm rounded-[32px] border border-white/20 bg-white/10 p-5 shadow-[0_30px_80px_rgba(255,111,145,.35)] backdrop-blur-xl"
                    style={{ animation: "ag-in 1.2s ease-out both" }}
                >
                    <div className="flex aspect-square items-center justify-center overflow-hidden rounded-[22px] bg-[#fff4ea] text-[#342057]">
                        {PHOTO ? <img src={PHOTO} alt="AirPods" className="h-full w-full object-cover" /> : <span className="text-xl italic">Tu foto aquí</span>}
                    </div>
                    <h2 className="mt-5 text-3xl font-light">AirPods pro de regalo </h2>
                    <p className="mt-2 italic text-[#ffc9a3]">Para que mi voz esté siempre cerca de ti.</p>
                    <div className="mt-2 h-24">
                        <Particles signal={1} />
                    </div>
                </div>
            )}
        </div>
    );
}