import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { animate, useInView } from "framer-motion";
import {
  Target,
  Eye,
  Compass,
  HeartHandshake,
  Phone,
  UserCheck,
  FileCheck2,
  ClipboardCheck,
  Award,
  Globe,
  ShieldCheck,
} from "lucide-react";
import Seo from "../components/Seo";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import SmartImage from "../components/SmartImage";
import CtaBanner from "../components/CtaBanner";
import { IMAGES, SITE, telHref } from "../data/site";

const BLOCKS = [
  {
    icon: Target,
    t: "Our Mission",
    d: "To help students explore international education opportunities and take informed, confident steps towards their academic future.",
  },
  {
    icon: Eye,
    t: "Our Vision",
    d: "To be a trusted guide for students seeking clear, honest and personalized information about studying abroad.",
  },
  {
    icon: Compass,
    t: "Our Approach",
    d: "We listen first, then explain options, requirements and procedures clearly, and support you through each stage of your application journey.",
  },
];

const FEATURES = [
  {
    icon: Award,
    t: "5+ Years of Experience",
    d: "More than five years of guiding students through admissions, applications and documentation.",
  },
  {
    icon: UserCheck,
    t: "Personalized One-to-One Guidance",
    d: "Advice shaped around your academic background, budget and goals.",
  },
  {
    icon: Globe,
    t: "Multiple Study Destinations",
    d: "Compare options across Europe, the UK and more with a clear overview of each.",
  },
  {
    icon: FileCheck2,
    t: "Application & Document Support",
    d: "Checklists and guidance for admissions, applications and visa paperwork.",
  },
  {
    icon: ShieldCheck,
    t: "Honest, Transparent Advice",
    d: "We never promise admissions or visa outcomes. Final decisions rest with universities and authorities.",
  },
];

const WHY = [
  {
    icon: Award,
    t: "5+ Years of Experience",
    d: "More than five years of guiding students through admissions, applications and documentation.",
  },
  {
    icon: UserCheck,
    t: "Personalized Guidance",
    d: "Advice based on your academic background, budget and goals.",
  },
  {
    icon: Globe,
    t: "Knowledge of Multiple Destinations",
    d: "Practical understanding of requirements and intakes across different study destinations.",
  },
  {
    icon: FileCheck2,
    t: "Clear Admission Information",
    d: "Plain-language explanations of requirements, timelines and next steps.",
  },
  {
    icon: ClipboardCheck,
    t: "Documentation & Application Support",
    d: "Checklists and step-by-step help so your application file is complete.",
  },
  {
    icon: ShieldCheck,
    t: "Honest Information",
    d: "We do not promise admissions or visa outcomes. Final decisions rest with universities and authorities.",
  },
];

const STATS = [
  { value: 5, suffix: "+", label: "Years of Experience" },
  { value: 15, suffix: "+", label: "Countries" },
  { value: 50, suffix: "+", label: "Universities" },
  { value: 1000, suffix: "+", label: "Courses" },
];

// Number that counts up once when scrolled into view
function CountUp({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) {
      setN(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {n.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <>
      <Seo
        title="About Us | MIR Education & Immigration Consultants"
        description="Learn about MIR Education & Immigration Consultants, our 5+ years of experience, mission, vision and approach to guiding students towards international education."
        path="/about"
      />
      <PageHeader
        eyebrow="About Us"
        title="About MIR Education & Immigration Consultants"
        desc="Guidance that helps you make informed decisions about studying abroad."
      />

      {/* Who we are */}
      <section className="section">
        <div className="container-x grid items-stretch gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text: left */}
          <Reveal className="flex flex-col justify-center">
            <h2 className="text-3xl sm:text-4xl lg:leading-tight">
              About <span className="text-burgundy">MIR Consultants</span>
            </h2>
            <div className="my-4 h-0.5 w-16 bg-gold" />
            <p className="text-[15px] leading-relaxed">
              MIR Education &amp; Immigration Consultants helps students explore
              international education opportunities. From choosing a suitable
              destination to understanding admission requirements and preparing
              applications, our team provides guidance throughout the process.
            </p>

            <ul className="mt-6 space-y-5">
              {FEATURES.map(({ icon: I, t, d }) => (
                <li key={t} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-gold shadow-md">
                    <I size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-semibold text-primary">
                      {t}
                    </span>
                    <span className="mt-0.5 block text-sm leading-relaxed">
                      {d}
                    </span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={telHref(SITE.phones[0])}
                className="btn-gold border border-primary/20"
              >
                <Phone size={16} aria-hidden="true" />
                Call {SITE.phones[0]}
              </a>
              <Link to="/contact#inquiry" className="btn-primary">
                Book Your Consultation
              </Link>
            </div>
          </Reveal>

          {/* Image: right, same height as the text */}
          <Reveal delay={0.1} className="flex">
            <div className="relative min-h-80 w-full">
              <div
                className="absolute -bottom-3 -left-3 h-full w-full rounded-2xl border border-gold"
                aria-hidden="true"
              />
              <div className="absolute inset-0">
                <SmartImage
                  src="/images/About.jpeg"
                  alt="MIR consultant guiding students"
                  label="MIR consultation"
                  className="h-full w-full rounded-2xl object-cover shadow-lg"
                />
              </div>

              {/* Experience badge */}
              <div className="absolute right-3 top-3 z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 border-gold bg-primary text-center text-white shadow-xl sm:-right-4 sm:-top-4 sm:h-28 sm:w-28">
                <span className="font-display text-3xl leading-none text-gold sm:text-4xl">
                  5+
                </span>
                <span className="mt-1 text-[10px] font-semibold uppercase leading-tight tracking-wider sm:text-xs">
                  Years of
                  <br />
                  Experience
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-xl border border-gold/60 bg-primary/90 px-4 py-3 text-white backdrop-blur sm:right-auto">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold text-primary">
                  <HeartHandshake size={18} aria-hidden="true" />
                </span>
                <span className="text-sm font-medium leading-tight">
                  Free initial consultation
                  <span className="block text-xs font-normal text-white/80">
                    Honest, personalized guidance
                  </span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      {/* Stats strip */}
      <section
        className="relative overflow-hidden bg-primary py-14 text-white"
        aria-label="MIR at a glance"
      >
        <div
          className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-gold/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-x relative grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.08}
              className="rounded-2xl border border-gold/40 bg-white/5 p-6 text-center"
            >
              <p className="font-display text-4xl text-gold sm:text-5xl">
                <CountUp to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-white/85">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Mission / Vision / Approach */}
      <section className="section bg-white">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {BLOCKS.map(({ icon: I, t, d }, i) => (
            <Reveal
              key={t}
              delay={i * 0.1}
              className="card h-full p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-gold bg-ivory text-olive">
                <I size={26} aria-hidden="true" />
              </span>
              <h3 className="text-xl">{t}</h3>
              <p className="mt-3 text-sm leading-relaxed">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why connect with MIR */}
      <section className="section">
        <div className="container-x max-w-5xl">
          <SectionHeading
            title="Why Students Should Connect with MIR Consultants"
            desc="With over five years of experience, we focus on clear, honest and personalized guidance for every student."
          />
          <ul className="grid gap-5 sm:grid-cols-2">
            {WHY.map(({ icon: I, t, d }, i) => {
              const first = i === 0;
              return (
                <li key={t} className="h-full">
                  <Reveal
                    delay={(i % 2) * 0.1}
                    className={`card flex h-full items-start gap-4 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                      first ? "border-gold! bg-primary! text-white" : ""
                    }`}
                  >
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full shadow-md ${
                        first ? "bg-gold text-primary" : "bg-primary text-gold"
                      }`}
                    >
                      <I size={22} aria-hidden="true" />
                    </span>
                    <span>
                      <span
                        className={`block text-lg font-semibold ${
                          first ? "text-white" : "text-primary"
                        }`}
                      >
                        {t}
                      </span>
                      <span
                        className={`mt-1 block text-sm leading-relaxed ${
                          first ? "text-white/85" : ""
                        }`}
                      >
                        {d}
                      </span>
                    </span>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
