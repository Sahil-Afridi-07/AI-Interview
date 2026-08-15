import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  PlayCircle,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";
import HeroVisual from "./HeroVisual";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950">

      {/* Background */}

      <div className="absolute inset-0">

        <div className="absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-emerald-500/10 blur-[140px]" />

        <div className="absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-amber-400/10 blur-[150px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 py-12">

        <div className="grid items-center gap-10 lg:grid-cols-2">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
          >

            {/* Badge */}

            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 backdrop-blur-xl">

              <Sparkles
                size={16}
                className="text-emerald-400"
              />

              <span className="text-sm font-medium text-emerald-300">
                AI Powered Interview Preparation
              </span>

            </div>

            {/* Heading */}

            <h1 className="mt-6 text-4xl font-black leading-tight text-white md:text-5xl lg:text-6xl">

              Master Interviews.

              <span className="block text-emerald-400">

                Build Confidence.

              </span>

              Land Better Jobs.

            </h1>

            {/* Description */}

            <p className="mt-7 max-w-lg text-base leading-8 text-slate-400">

              Practice AI mock interviews, improve communication,
              solve coding challenges and receive instant feedback—
              everything you need to crack your dream company.

            </p>

            {/* Buttons */}

            <div className="mt-10 flex flex-wrap gap-5">

              <Link
                to="/signup"
                className="group flex items-center gap-2 rounded-xl bg-emerald-500 px-7 py-3 font-semibold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-400 hover:shadow-[0_0_40px_rgba(16,185,129,.35)]"
              >
                Get Started

                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />

              </Link>

              <button className="flex items-center gap-2 rounded-xl border border-slate-700 px-7 py-3 font-semibold text-slate-300 transition hover:border-amber-400 hover:text-white">

                <PlayCircle size={18} />

                Watch Demo

              </button>

            </div>

            {/* Trusted */}

            <div className="mt-10 flex items-center gap-5">

              <div className="flex -space-x-3">

                <div className="h-11 w-11 rounded-full border-2 border-slate-950 bg-emerald-500" />

                <div className="h-11 w-11 rounded-full border-2 border-slate-950 bg-amber-400" />

                <div className="h-11 w-11 rounded-full border-2 border-slate-950 bg-slate-300" />

              </div>

              <div>

                <p className="font-semibold text-white">

                  Trusted by 12,000+ learners

                </p>

                <p className="text-sm text-slate-500">

                  Preparing for Google, Amazon, Microsoft & more

                </p>

              </div>

            </div>

            {/* Features */}

            <div className="mt-10 flex flex-wrap gap-5">

              <div className="flex items-center gap-2">

                <CheckCircle2
                  size={18}
                  className="text-emerald-400"
                />

                <span className="text-slate-300">

                  AI Mock Interviews

                </span>

              </div>

              <div className="flex items-center gap-2">

                <CheckCircle2
                  size={18}
                  className="text-emerald-400"
                />

                <span className="text-slate-300">

                  Coding Practice

                </span>

              </div>

              <div className="flex items-center gap-2">

                <CheckCircle2
                  size={18}
                  className="text-emerald-400"
                />

                <span className="text-slate-300">

                  Resume Review

                </span>

              </div>

            </div>

            {/* Stats */}

            <div className="mt-12 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 backdrop-blur-xl">

              <div className="grid grid-cols-3">

                <div>

                  <h3 className="text-3xl font-bold text-white">

                    12K+

                  </h3>

                  <p className="mt-2 text-sm text-slate-500">

                    Active Users

                  </p>

                </div>

                <div className="border-x border-slate-800 px-6">

                  <h3 className="text-3xl font-bold text-white">

                    350K+

                  </h3>

                  <p className="mt-2 text-sm text-slate-500">

                    Interviews

                  </p>

                </div>

                <div className="pl-6">

                  <h3 className="text-3xl font-bold text-white">

                    95%

                  </h3>

                  <p className="mt-2 text-sm text-slate-500">

                    Success Rate

                  </p>

                </div>

              </div>

            </div>

          </motion.div>

          {/* RIGHT */}

         

        {/* Dashboard component will come here */}
        <div className="hidden lg:flex items-center justify-center">
            <HeroVisual />
        </div>

         

        </div>

      </div>

    </section>
  );
}