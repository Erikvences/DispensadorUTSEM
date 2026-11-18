import { ArrowRight, Check, Droplets, Gauge, Smartphone, Waves } from "lucide-react";
import { Link } from "react-router-dom";

const apkUrl = import.meta.env.VITE_ANDROID_APK_URL || "/downloads/dispensador-utsem.apk";

function Landing() {
    return (
        <main className="min-h-screen overflow-hidden bg-[#f4f8f5] text-slate-900">
            <section className="relative isolate px-6 pb-20 pt-6 lg:px-12">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_10%,rgba(49,130,93,0.18),transparent_34%),linear-gradient(135deg,#f4f8f5_0%,#e4f1e7_48%,#d5e9dc_100%)]" />
                <nav className="mx-auto flex max-w-7xl items-center justify-between">
                    <Link to="/" className="flex items-center gap-3" aria-label="Dispensador UTSEM">
                        <img src="/logo-utsem.png" alt="Logo UTSEM" className="h-14 w-14 rounded-full object-cover shadow-lg shadow-emerald-900/15" />
                        <span className="text-lg font-black tracking-tight">DISPENSADOR<span className="text-emerald-700">UTSEM</span></span>
                    </Link>
                    <Link to="/login" className="rounded-full border border-slate-300 bg-white/70 px-5 py-2.5 text-sm font-bold text-slate-800 backdrop-blur transition hover:border-emerald-600 hover:text-emerald-700">
                        Iniciar sesión
                    </Link>
                </nav>

                <div className="mx-auto grid max-w-7xl items-center gap-14 pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:pt-28">
                    <div className="max-w-2xl">
                        <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-emerald-800">
                            <span className="h-2 w-2 rounded-full bg-emerald-600" /> Agua inteligente para UTSEM
                        </p>
                        <h1 className="text-5xl font-black leading-[0.98] tracking-tight text-slate-950 sm:text-6xl lg:text-8xl">
                            Llena tu botella. <span className="text-emerald-700">Sin complicaciones.</span>
                        </h1>
                        <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
                            Un dispensador conectado que administra cada llenado con QR, sensores y control de consumo en tiempo real.
                        </p>
                        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                            <Link to="/login" className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 px-6 py-3.5 font-bold text-white shadow-xl shadow-emerald-900/20 transition hover:-translate-y-0.5 hover:bg-emerald-800">
                                Usar dispensador <ArrowRight size={18} />
                            </Link>
                            <a href={apkUrl} download className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/75 px-6 py-3.5 font-bold text-slate-800 transition hover:-translate-y-0.5 hover:border-emerald-600 hover:text-emerald-700">
                                <Smartphone size={18} /> Descargar app Android
                            </a>
                        </div>
                        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-slate-600">
                            <span className="flex items-center gap-2"><Check size={17} className="text-emerald-700" /> Control por QR</span>
                            <span className="flex items-center gap-2"><Check size={17} className="text-emerald-700" /> Pausa automática</span>
                            <span className="flex items-center gap-2"><Check size={17} className="text-emerald-700" /> Consumo registrado</span>
                        </div>
                    </div>

                    <div className="relative mx-auto w-full max-w-md">
                        <div className="absolute -inset-5 rounded-[3rem] border border-white/80 bg-white/30 rotate-3" />
                        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/80 bg-slate-950 p-5 shadow-2xl shadow-emerald-950/20">
                            <div className="flex items-center justify-between border-b border-white/10 pb-4 text-white">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">DIS001</p>
                                    <p className="mt-1 text-xl font-bold">Dispensador activo</p>
                                </div>
                                <span className="flex items-center gap-2 rounded-full bg-emerald-400/15 px-3 py-1.5 text-xs font-bold text-emerald-300"><span className="h-2 w-2 rounded-full bg-emerald-400" /> En línea</span>
                            </div>
                            <div className="relative mt-5 flex h-80 items-end justify-center overflow-hidden rounded-4xl bg-[linear-gradient(160deg,#163d38,#0d2529)]">
                                <div className="absolute bottom-0 h-48 w-64 rounded-t-[5rem] bg-[linear-gradient(90deg,#2a7669,#5dbca1,#21594f)] opacity-90" />
                                <div className="absolute bottom-20 h-28 w-28 rounded-full border-8 border-white/20 bg-white/10" />
                                <Waves className="relative z-10 mb-10 text-white/80" size={62} strokeWidth={1.2} />
                                <p className="absolute bottom-5 left-0 right-0 text-center text-sm font-semibold text-white/70">Agua disponible para tu siguiente llenado</p>
                            </div>
                            <div className="mt-5 grid grid-cols-2 gap-3">
                                <div className="rounded-2xl bg-white/10 p-4 text-white"><Gauge size={19} className="text-emerald-300" /><p className="mt-3 text-xs text-white/50">Nivel actual</p><p className="text-xl font-bold">8.4 L</p></div>
                                <div className="rounded-2xl bg-white/10 p-4 text-white"><Droplets size={19} className="text-cyan-300" /><p className="mt-3 text-xs text-white/50">Hoy</p><p className="text-xl font-bold">12 llenados</p></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-y border-slate-200 bg-white px-6 py-20 lg:px-12">
                <div className="mx-auto max-w-7xl">
                    <div className="max-w-xl">
                        <p className="text-sm font-black uppercase tracking-[0.18em] text-emerald-700">Así funciona</p>
                        <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">Una experiencia clara en cada llenado.</h2>
                    </div>
                    <div className="mt-12 grid gap-5 md:grid-cols-3">
                        {[
                            ["01", "Genera tu QR", "Elige la cantidad que necesitas desde la aplicación."],
                            ["02", "Coloca tu botella", "El sensor confirma la posición antes de iniciar."],
                            ["03", "Recibe tu agua", "El sistema controla el flujo y registra el consumo."]
                        ].map(([numero, titulo, texto]) => (
                            <article key={numero} className="border-t-4 border-emerald-700 bg-slate-50 p-6">
                                <span className="text-sm font-black text-emerald-700">{numero}</span>
                                <h3 className="mt-12 text-2xl font-black text-slate-900">{titulo}</h3>
                                <p className="mt-3 leading-7 text-slate-600">{texto}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-slate-950 px-6 py-20 text-white lg:px-12">
                <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                    <div>
                        <p className="text-sm font-black uppercase tracking-[0.18em] text-emerald-300">Listo para comenzar</p>
                        <h2 className="mt-3 max-w-2xl text-4xl font-black tracking-tight sm:text-5xl">Tu próximo llenado empieza con un QR.</h2>
                    </div>
                    <Link to="/login" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-emerald-400 px-6 py-3.5 font-black text-slate-950 transition hover:bg-emerald-300">Entrar a la app <ArrowRight size={18} /></Link>
                </div>
            </section>

            <footer className="bg-slate-950 px-6 pb-8 text-sm text-slate-400 lg:px-12">
                <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <span>Dispensador UTSEM</span>
                    <span>Agua, tecnología y comunidad.</span>
                </div>
            </footer>
        </main>
    );
}

export default Landing;
