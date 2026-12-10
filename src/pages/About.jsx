import { Link } from "react-router-dom";
import {
  Target,
  Eye,
  Compass,
  HeartHandshake,
  Phone,
  UserCheck,
  FileCheck2,
  ClipboardCheck,
  MessageCircle,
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
const WHY = [
  "Personalized guidance based on your background and goals",
  "Clear explanations of admission requirements",
  "Support with documentation and applications",
  "Honest information — we do not promise admissions or visa outcomes",
];

const HIGHLIGHTS = [
  {
    icon: UserCheck,
    t: "One-to-One Consultation",
    d: "Your goals and background come first.",
  },
  {
    icon: FileCheck2,
    t: "Clear Information",
    d: "Requirements, intakes and timelines in plain language.",
  },
  {
    icon: ClipboardCheck,
    t: "Document Support",
    d: "Checklists and guidance for your application.",
  },
  {
    icon: MessageCircle,
    t: "Easy to Reach",
    d: "Talk to our team by phone or WhatsApp.",
  },
];

export default function About() {
  return (
    <>
      <Seo
        title="About Us | MIR Education & Immigration Consultants"
        description="Learn about MIR Education & Immigration Consultants, our mission, vision and approach to guiding students towards international education."
        path="/about"
      />
      <PageHeader
        eyebrow="About Us"
        title="About MIR Education & Immigration Consultants"
        desc="Guidance that helps you make informed decisions about studying abroad."
      />

      <section className="section">
        <div className="container-x grid items-stretch gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal className="flex flex-col justify-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Who We Are
            </p>
            <h2 className="text-3xl lg:text-[2rem] lg:leading-tight">
              Your Trusted Guide to Studying Abroad
            </h2>
            <div className="my-4 h-0.5 w-16 bg-gold" />
            <p className="text-[15px] leading-relaxed">
              MIR Education &amp; Immigration Consultants helps students explore
              international education opportunities. From choosing a suitable
              destination to understanding admission requirements and preparing
              applications, our team provides guidance throughout the process.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed">
              Requirements differ by university, country and applicant
              circumstances, so we focus on giving you accurate, personalized
              information. Final decisions on admissions and visas always rest
              with universities and the relevant authorities.
            </p>

            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {HIGHLIGHTS.map(({ icon: I, t, d }) => (
                <li
                  key={t}
                  className="flex items-start gap-3 rounded-xl border border-gold/40 bg-white p-3"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold bg-ivory text-olive">
                    <I size={16} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-primary">
                      {t}
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed">
                      {d}
                    </span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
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

          <Reveal delay={0.1} className="flex">
            <div className="relative w-full min-h-72">
              <div
                className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl border border-gold"
                aria-hidden="true"
              />
              <SmartImage
                src={IMAGES.consult}
                alt="Student consultation"
                label="MIR consultation"
                className="relative h-full w-full rounded-2xl object-cover shadow-lg"
              />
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

      <section className="section bg-white">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {BLOCKS.map(({ icon: I, t, d }, i) => (
            <Reveal key={t} delay={i * 0.1} className="card h-full p-7">
              <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-gold bg-ivory text-olive">
                <I size={26} aria-hidden="true" />
              </span>
              <h3 className="text-xl">{t}</h3>
              <p className="mt-3 text-sm leading-relaxed">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-x max-w-3xl">
          <SectionHeading title="Why Students Should Connect with MIR" />
          <ul className="space-y-4">
            {WHY.map((w) => (
              <li key={w} className="card flex items-center gap-4 p-4">
                <HeartHandshake
                  size={22}
                  className="shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span>{w}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
