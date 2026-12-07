"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, ArrowRight, Play, X, Check, Copy } from "lucide-react";

/**
 * ============================================================================
 * 1. PORTFOLIO CONFIG — YOUR LINKS, VIDEOS & IMAGE PATHS
 * ============================================================================
 */
const PORTFOLIO_CONFIG = {
  name: "Ken Gonzales",
  role: "Marketing & Operations Virtual Assistant",
  email: "johnkenn.gonzales@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/kengonzales-va/",
  upworkUrl:
    "https://www.upwork.com/freelancers/~017dd942fab1305a1d?mp_source=share",
  onlineJobsUrl: "https://www.onlinejobs.ph/jobseekers/info/1670614",
  resumeUrl:
    "https://drive.google.com/file/d/1eZEdiE2DmeZjvCpUqLBoXb8jUr87fiB3/view?usp=sharing",
  bookCallUrl: "https://cal.com/ken-gonzales/discovery-call",
  headshotSrc: "/images/headshot.jpg",

  // Paste YouTube/Loom embed URLs once recorded (e.g. "https://www.youtube.com/embed/VIDEO_ID")
  introVideoEmbedUrl: "https://www.youtube.com/embed/lds9qQN6vdo",
  kwadwoTestimonialEmbedUrl: "",
};

type WorkCategory = "All" | "Meta Ads" | "Video & Podcast" | "Brand Launch";

interface WorkItem {
  id: string;
  category: Exclude<WorkCategory, "All">;
  tag: string;
  title: string;
  client: string;
  summary: string;
  ctaLabel: string;
  link: string;
  imageSrc: string;
}

interface AdPortfolioItem {
  type: "image" | "video";
  src: string;
  caption: string;
}

const META_ADS_GALLERY: AdPortfolioItem[] = [
  {
    type: "video",
    src: "/images/adsreel-book-finisher.mp4",
    caption:
      "TOP-PERFORMING AD — Book Finishers Summit 2026 (9:16 Founder UGC Talking-Head & Hook Banner)",
  },
  {
    type: "video",
    src: "/images/adsreel-5.mp4",
    caption: "Hospitality Giveaway Ad — 9:16 Hook & Property Tour Reel",
  },
  {
    type: "video",
    src: "/images/adsreel-3.mp4",
    caption:
      "B2B Webinar Registration Ad — Split-Screen Talking Head & Captions",
  },
  {
    type: "video",
    src: "/images/adsreel-4.mp4",
    caption: "Glamping ROI Hook Ad — Fast-Paced Itemized Breakdown Reel",
  },
  {
    type: "video",
    src: "/images/adsreel-6.mp4",
    caption: "Creator Offer DM Funnel Ad — Scroll-Stopping Pattern Interrupt",
  },
  {
    type: "video",
    src: "/images/adsreel-2.mp4",
    caption: "Mobile App Conversion Ad — Clean Product UI Motion Creative",
  },
  {
    type: "video",
    src: "/images/adsreel-1.mp4",
    caption: "Sports Event Promo — 1:1 Square Action Video Ad",
  },
  {
    type: "image",
    src: "/images/adsad-cover-1.jpg",
    caption: "Course Launch & Sales Conversion — Multi-Speaker Split Creative",
  },
  {
    type: "image",
    src: "/images/adsad-cover-3.png",
    caption:
      "Local Event Registration — High-Contrast Square Static Creative",
  },
  {
    type: "image",
    src: "/images/adsad-cover-2.jpg",
    caption: "Travel Giveaway Campaign — Vertical Story & Feed Cover",
  },
];

const SELECTED_WORK: WorkItem[] = [
  {
    id: "meta-ads",
    category: "Meta Ads",
    tag: "Meta Ads & Creatives",
    title: "Meta Ad Creatives & Event Campaigns",
    client: "The Art of Online Business",
    summary:
      "High-converting static creatives, short-form video ads, audience targeting research, and campaign performance reporting.",
    ctaLabel: "View samples",
    link: "#work",
    imageSrc: "/images/imageswork-meta-ads.jpg",
  },
  {
    id: "video-podcast",
    category: "Video & Podcast",
    tag: "Video, Podcast & Courses",
    title: "End-to-End Video, Podcast & Course Production",
    client: "The Art of Online Business & Pass The Timer",
    summary:
      "Full-length YouTube episodes, Apple Podcasts audio, multi-module online courses, and high-retention short-form social reels.",
    ctaLabel: "Watch work",
    link: "https://www.youtube.com/@theartofonlinebusiness",
    imageSrc: "/images/imageswork-video-podcast.jpg",
  },
  {
    id: "tappin-launch",
    category: "Brand Launch",
    tag: "Brand Launch",
    title: "tappin.ph Multi-Platform Brand Launch",
    client: "tappin.ph",
    summary:
      "Brand positioning, visual assets, and multi-platform organic content rollout across Facebook, Instagram, Threads, TikTok, and LinkedIn.",
    ctaLabel: "View brand",
    link: "https://tappin.ph",
    imageSrc: "/images/imageswork-tappin.jpg",
  },
];

const SERVICES = [
  {
    title: "Video & Podcast Production",
    description:
      "End-to-end editing and publishing for long-form YouTube episodes, Apple Podcasts, online courses, and short-form social reels.",
    tools: "CapCut Pro, Descript, Adobe Premiere Pro, Audacity, StreamYard",
  },
  {
    title: "Paid Ads & Organic Social",
    description:
      "Designing scroll-stopping Meta ad creatives, compiling performance reports, conducting audience research, and running multi-platform calendars.",
    tools: "Meta Ads Manager, Google Ads, Canva, Adobe Photoshop",
  },
  {
    title: "Operations, SOPs & CRM",
    description:
      "Managing and documenting repeatable Standard Operating Procedures, client onboarding workflows, and clean CRM databases.",
    tools: "Notion, ClickUp, Asana, Kajabi, ClickFunnels, ActiveCampaign",
  },
  {
    title: "Executive & AI Workflows",
    description:
      "Managing executive inboxes, multi-time-zone scheduling, and AI-accelerated research, hook ideation, and documentation.",
    tools:
      "OnceHub, Google Workspace, ChatGPT, Google Gemini, Claude AI, Descript AI",
  },
];

const EXPERIENCE = [
  {
    index: "01",
    category: "Brand Building & Organic Growth",
    company: "tappin.ph",
    role: "Co-Founder & Marketing Lead",
    summary:
      "Spearhead brand positioning, organic social media strategy, content calendars, and multi-platform content production across Facebook, Instagram, Threads, TikTok, and LinkedIn.",
  },
  {
    index: "02",
    category: "Content, Paid Ads & Operations",
    company: "The Art of Online Business",
    role: "Virtual Assistant & Content Editor",
    summary:
      "Support U.S. founder Kwadwo Sampany-Kessie across YouTube and Apple Podcasts production, multi-module course editing, Meta ad creatives, audience research, and SOP management.",
  },
  {
    index: "03",
    category: "Paid Search & Campaign Support",
    company: "TallBox",
    role: "Junior Google Ads Manager Intern",
    summary:
      "Supported paid search campaigns through keyword and competitor research, ad copy testing, and structured campaign performance reporting.",
  },
  {
    index: "04",
    category: "Executive Operations & Support",
    company: "Chris Rastelli Music LLC",
    role: "Executive Virtual Assistant",
    summary:
      "Managed executive email correspondence, client inquiries, contact databases, multi-time-zone booking logistics, and promotional graphics.",
  },
];

const TOOLKIT = [
  {
    category: "Creative & Video",
    items:
      "CapCut Pro, Descript, Adobe Premiere Pro, Adobe Photoshop, Audacity, StreamYard, Canva",
  },
  {
    category: "Paid Ads & Funnels",
    items:
      "Meta Ads Manager, Google Ads, Kajabi, ClickFunnels, ActiveCampaign, WordPress",
  },
  {
    category: "Operations & CRM",
    items:
      "Notion, ClickUp, Asana, Trello, OnceHub, Google Workspace, Slack, Zoom, Loom",
  },
  {
    category: "AI Productivity",
    items: "ChatGPT, Google Gemini, Claude AI, Descript AI",
  },
];

const NAV_ITEMS = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "experience", label: "Experience" },
  { id: "tools", label: "Tools" },
  { id: "contact", label: "Contact" },
];

const WORK_TABS: WorkCategory[] = [
  "All",
  "Meta Ads",
  "Video & Podcast",
  "Brand Launch",
];

export default function PortfolioPage() {
  const [activeSection, setActiveSection] = useState<string>("");
  const [selectedFilter, setSelectedFilter] = useState<WorkCategory>("All");
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Scroll-Spy: Dynamically updates active nav highlight & highlights Contact at page bottom
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < 280) {
        setActiveSection("");
        return;
      }

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (isAtBottom) {
        setActiveSection("contact");
        return;
      }

      const scrollPosition = window.scrollY + 220;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close modals on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setVideoModalOpen(false);
        setGalleryOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredWork =
    selectedFilter === "All"
      ? SELECTED_WORK
      : SELECTED_WORK.filter((item) => item.category === selectedFilter);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* =====================================================================
          STICKY MINIMALIST HEADER
         ===================================================================== */}
      <header className="sticky top-0 z-40 border-b border-[#1A1A1A] bg-black/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
          <a
            href="#"
            className="font-[family-name:var(--font-jakarta)] text-base font-semibold tracking-tight text-white"
          >
            {PORTFOLIO_CONFIG.name}
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative py-1 text-sm transition-colors duration-200 ${isActive ? "text-white" : "text-[#737373] hover:text-white"
                    }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[1px] bg-white transition-all duration-300 ${isActive ? "w-full" : "w-0"
                      }`}
                  />
                </a>
              );
            })}
          </nav>

          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-white transition-opacity hover:opacity-80"
          >
            <span>Let’s talk</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>
      </header>

      {/* =====================================================================
          HERO SECTION
         ===================================================================== */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-20 md:px-10 md:pb-28 md:pt-28">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12">
          {/* Left Typography & CTAs */}
          <div className="lg:col-span-7">
            <h1 className="font-[family-name:var(--font-jakarta)] text-4xl font-semibold leading-[1.06] tracking-[-0.04em] text-white sm:text-6xl lg:text-[64px]">
              Creative marketing execution. Streamlined operations.
            </h1>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-[#888888] sm:text-lg">
              I’m Ken—a Marketing &amp; Operations Virtual Assistant helping U.S.
              founders, podcasters, and agencies scale YouTube/podcast content,
              Meta ad creatives, and structured SOP systems.
            </p>

            {/* Minimalist Arrow Links */}
            <div className="mt-10 flex flex-wrap items-center gap-8">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 border-b border-white pb-1 text-sm font-medium text-white transition-opacity hover:opacity-75"
              >
                <span>View selected work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href={PORTFOLIO_CONFIG.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 pb-1 text-sm text-[#888888] transition-colors hover:text-white"
              >
                <span>Download resume</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>

            {/* Clean Inline Metrics */}
            <div className="mt-16 grid grid-cols-2 gap-8 border-t border-[#222222] pt-8 sm:max-w-md">
              <div>
                <p className="font-[family-name:var(--font-jakarta)] text-3xl font-semibold tracking-tight text-white">
                  5+
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#737373]">
                  Years U.S. remote experience
                </p>
              </div>
              <div>
                <p className="font-[family-name:var(--font-jakarta)] text-3xl font-semibold tracking-tight text-white">
                  5+
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#737373]">
                  Social media &amp; YouTube channels managed
                </p>
              </div>
            </div>
          </div>

          {/* Right Sharp-Edged Studio Portrait + 1-Min Intro Trigger */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#222222] bg-[#0D0D0D]">
              <img
                src={PORTFOLIO_CONFIG.headshotSrc}
                alt="Ken Gonzales"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <button
              type="button"
              onClick={() => setVideoModalOpen(true)}
              className="group mt-4 flex w-full cursor-pointer items-center justify-between border-b border-[#222222] py-3 text-left text-sm text-[#A3A3A3] transition-colors hover:border-white hover:text-white"
            >
              <span className="inline-flex items-center gap-2.5">
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Watch 1-Minute Introduction</span>
              </span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Quiet Monochrome Client Strip */}
        <div className="mt-24 border-t border-[#222222] pt-8">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#555555]">
            Trusted by founders &amp; teams
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-10 gap-y-4 text-sm font-medium text-[#737373]">
            <span className="transition-colors hover:text-white">
              The Art of Online Business
            </span>
            <span className="transition-colors hover:text-white">
              Pass The Timer
            </span>
            <span className="transition-colors hover:text-white">tappin.ph</span>
            <span className="transition-colors hover:text-white">TallBox</span>
            <span className="transition-colors hover:text-white">
              Chris Rastelli Music LLC
            </span>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SELECTED WORK (FILTERABLE 3-COLUMN HORIZONTAL GRID)
         ===================================================================== */}
      <section id="work" className="border-t border-[#222222] py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#666666]">
                Selected Work
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-jakarta)] text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                Campaigns, content &amp; brand launches.
              </h2>
            </div>

            {/* Minimal Underlined Filter Tabs */}
            <div className="flex flex-wrap items-center gap-6">
              {WORK_TABS.map((tab) => {
                const active = selectedFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSelectedFilter(tab)}
                    className={`cursor-pointer border-b pb-1 text-xs uppercase tracking-[0.12em] transition-colors ${active
                        ? "border-white text-white"
                        : "border-transparent text-[#666666] hover:text-white"
                      }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3-Column Equal Grid */}
          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
            {filteredWork.map((work) => {
              const isMetaGallery = work.id === "meta-ads";

              const cardContent = (
                <>
                  <div className="aspect-[16/10] w-full overflow-hidden border border-[#222222] bg-[#0D0D0D] transition-colors duration-500 group-hover:border-white/40">
                    <img
                      src={work.imageSrc}
                      alt={work.title}
                      className="h-full w-full object-cover grayscale transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                    />
                  </div>

                  <div className="mt-5">
                    <p className="text-[11px] uppercase tracking-[0.15em] text-[#666666]">
                      {work.tag}
                    </p>
                    <h3 className="mt-2 font-[family-name:var(--font-jakarta)] text-xl font-medium tracking-tight text-white">
                      {work.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#737373]">{work.client}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#888888]">
                      {work.summary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-white">
                      <span>{work.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </>
              );

              if (isMetaGallery) {
                return (
                  <button
                    key={work.id}
                    type="button"
                    onClick={() => {
                      setActiveSlide(0);
                      setGalleryOpen(true);
                    }}
                    className="group block cursor-pointer text-left"
                  >
                    {cardContent}
                  </button>
                );
              }

              return (
                <a
                  key={work.id}
                  href={work.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  {cardContent}
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          WHAT I DO (4-COLUMN BORDERLESS TYPOGRAPHIC GRID)
         ===================================================================== */}
      <section
        id="services"
        className="border-t border-[#222222] py-24 md:py-32"
      >
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#666666]">
            What I Do
          </p>
          <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-jakarta)] text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
            Creative execution paired with daily operational structure.
          </h2>

          <div className="mt-16 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <div
                key={service.title}
                className="border-t border-[#222222] pt-6"
              >
                <h3 className="font-[family-name:var(--font-jakarta)] text-lg font-medium tracking-tight text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#888888]">
                  {service.description}
                </p>
                <p className="mt-5 text-xs leading-relaxed text-[#555555]">
                  {service.tools}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          EXPERIENCE (FULL-WIDTH HAIRLINE ROWS — NO DATES / NO EDUCATION)
         ===================================================================== */}
      <section
        id="experience"
        className="border-t border-[#222222] py-24 md:py-32"
      >
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#666666]">
            Experience
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-jakarta)] text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
            Five years supporting founders &amp; digital brands.
          </h2>

          <div className="mt-14 border-t border-[#222222]">
            {EXPERIENCE.map((item) => (
              <div
                key={item.company}
                className="grid grid-cols-1 gap-4 border-b border-[#222222] py-8 transition-colors hover:bg-[#080808] md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <div className="text-xs uppercase tracking-[0.14em] text-[#666666] md:col-span-4">
                  <span className="mr-3 text-[#444444]">{item.index}</span>
                  {item.category}
                </div>

                <div className="md:col-span-4">
                  <h3 className="font-[family-name:var(--font-jakarta)] text-lg font-medium text-white">
                    {item.company}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#888888]">{item.role}</p>
                </div>

                <p className="text-sm leading-relaxed text-[#737373] md:col-span-4">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          OPTIONAL: KWADWO VIDEO TESTIMONIAL (UNCOMMENT WHEN READY)
         ===================================================================== */}
      {/*
      <section className="border-t border-[#222222] py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#666666]">
            Client Endorsement
          </p>
          <div className="mt-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="aspect-video w-full border border-[#222222] bg-[#0D0D0D] lg:col-span-7">
              <iframe
                src={PORTFOLIO_CONFIG.kwadwoTestimonialEmbedUrl}
                title="Kwadwo Sampany-Kessie Testimonial"
                className="h-full w-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="lg:col-span-5">
              <blockquote className="font-[family-name:var(--font-jakarta)] text-2xl font-medium leading-snug tracking-tight text-white">
                “Add Kwadwo’s standout quote here once he sends the clip.”
              </blockquote>
              <p className="mt-6 text-sm font-medium text-white">
                Kwadwo Sampany-Kessie
              </p>
              <p className="text-xs text-[#737373]">
                Founder, The Art of Online Business
              </p>
            </div>
          </div>
        </div>
      </section>
      */}

      {/* =====================================================================
          TOOLS ("WE KEEP OUR TOOLKIT SIMPLE." — CLEAN TYPOGRAPHIC GRID)
         ===================================================================== */}
      <section id="tools" className="border-t border-[#222222] py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#666666]">
                Tools
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-jakarta)] text-3xl font-semibold tracking-[-0.03em] text-white">
                We keep our toolkit simple.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:col-span-8">
              {TOOLKIT.map((group) => (
                <div
                  key={group.category}
                  className="border-t border-[#222222] pt-5"
                >
                  <h3 className="font-[family-name:var(--font-jakarta)] text-base font-medium text-white">
                    {group.category}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#888888]">
                    {group.items}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CONTACT & MINIMALIST FOOTER
         ===================================================================== */}
      <footer
        id="contact"
        className="border-t border-[#222222] pt-24 pb-12 md:pt-32"
      >
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-[family-name:var(--font-jakarta)] text-5xl font-semibold tracking-[-0.04em] text-white sm:text-7xl">
                Let’s talk.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-[#888888]">
                Ready to take content production and daily operations off your
                plate? Book a quick intro call or reach out directly.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-8">
                <a
                  href={PORTFOLIO_CONFIG.bookCallUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 border-b border-white pb-1 text-sm font-medium text-white transition-opacity hover:opacity-75"
                >
                  <span>Book a discovery call</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 pb-1 text-sm text-[#888888] transition-colors hover:text-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-white" />
                      <span className="text-white">Email copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>{PORTFOLIO_CONFIG.email}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Direct Profile Links */}
            <div className="flex flex-col justify-end space-y-4 lg:col-span-5 lg:items-end">
              <a
                href={PORTFOLIO_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm text-[#888888] transition-colors hover:text-white"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={PORTFOLIO_CONFIG.upworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm text-[#888888] transition-colors hover:text-white"
              >
                <span>Upwork</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={PORTFOLIO_CONFIG.onlineJobsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm text-[#888888] transition-colors hover:text-white"
              >
                <span>OnlineJobs.ph</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          {/* Bottom Hairline Bar */}
          <div className="mt-24 flex flex-col items-start justify-between gap-4 border-t border-[#222222] pt-8 text-xs text-[#666666] sm:flex-row sm:items-center">
            <span>{PORTFOLIO_CONFIG.name}</span>
            <span>{PORTFOLIO_CONFIG.role}</span>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          1-MINUTE INTRO VIDEO GLASS MODAL
         ===================================================================== */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md transition-opacity"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl border border-white/15 bg-[#0C0C0C]/90 shadow-2xl backdrop-blur-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <span className="text-xs uppercase tracking-[0.15em] text-[#A3A3A3]">
                1-Minute Introduction — Ken Gonzales
              </span>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="cursor-pointer text-[#888888] transition-colors hover:text-white"
                aria-label="Close video"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black/60">
              {PORTFOLIO_CONFIG.introVideoEmbedUrl ? (
                <iframe
                  src={PORTFOLIO_CONFIG.introVideoEmbedUrl}
                  title="Ken Gonzales 1-Minute Intro"
                  className="h-full w-full"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                  <p className="font-[family-name:var(--font-jakarta)] text-lg font-medium text-white">
                    Intro Video Coming Soon
                  </p>
                  <p className="mt-2 max-w-md text-xs leading-relaxed text-[#888888]">
                    Paste your unlisted YouTube or Loom embed URL into{" "}
                    <code className="text-white">introVideoEmbedUrl</code> at the
                    top of <code className="text-white">app/page.tsx</code>.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          META ADS CREATIVE & REELS GLASS GALLERY MODAL
         ===================================================================== */}
      {galleryOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md transition-opacity"
          onClick={() => setGalleryOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl border border-white/15 bg-[#0C0C0C]/90 shadow-2xl backdrop-blur-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <span className="text-xs uppercase tracking-[0.15em] text-[#A3A3A3]">
                Meta Ads &amp; Video Creatives ({activeSlide + 1} /{" "}
                {META_ADS_GALLERY.length})
              </span>
              <button
                type="button"
                onClick={() => setGalleryOpen(false)}
                className="cursor-pointer text-[#888888] transition-colors hover:text-white"
                aria-label="Close gallery"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Active Graphic or Video Reel Display */}
            <div className="flex max-h-[72vh] items-center justify-center bg-black/50 p-6">
              {META_ADS_GALLERY[activeSlide].type === "video" ? (
                <video
                  key={META_ADS_GALLERY[activeSlide].src}
                  src={META_ADS_GALLERY[activeSlide].src}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[64vh] w-auto border border-white/15 bg-black"
                />
              ) : (
                <img
                  src={META_ADS_GALLERY[activeSlide].src}
                  alt={META_ADS_GALLERY[activeSlide].caption}
                  className="max-h-[64vh] w-auto border border-white/15 object-contain"
                />
              )}
            </div>

            {/* Bottom Controls & Caption */}
            <div className="flex flex-col justify-between gap-4 border-t border-white/10 px-6 py-4 sm:flex-row sm:items-center">
              <p className="text-xs text-[#A3A3A3]">
                {META_ADS_GALLERY[activeSlide].caption}
              </p>

              <div className="flex items-center gap-6 text-xs uppercase tracking-[0.12em]">
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide((prev) =>
                      prev === 0 ? META_ADS_GALLERY.length - 1 : prev - 1
                    )
                  }
                  className="cursor-pointer text-[#888888] transition-colors hover:text-white"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide((prev) =>
                      prev === META_ADS_GALLERY.length - 1 ? 0 : prev + 1
                    )
                  }
                  className="cursor-pointer text-white transition-opacity hover:opacity-75"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}