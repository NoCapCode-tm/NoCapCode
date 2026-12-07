import React, { useRef, useMemo, useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import styles from "../CSS/Service.module.css";
import Navbar from "./Navbar";
import { Helmet } from "react-helmet-async";
import SEO from "./SEO";
import Footer from "./Footer";
import { toast } from "react-toastify";
import axios from "axios";
import {
  TerminalSquare,
  Repeat,
  PieChart,
  GitPullRequest,
  Tag,
  TextSearch,
  Database,
  BarChart2,
  Share2,
  Zap,
  ArrowUpRight,
  ArrowRight,
  X,
  Check,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
  Building2,
  User,
  Phone,
  Mail,
  Users,
  Globe,
  Loader2,
  Clock,
} from "lucide-react";

const heroPillars = [
  { num: "01", title: "Custom Software", sub: "Internal tools & SaaS MVPs" },
  { num: "02", title: "AI & Automation", sub: "Zero-friction workflows" },
  { num: "03", title: "Web & SEO Systems", sub: "Built for speed & visibility" },
  { num: "04", title: "Clear Ownership", sub: "Zero throwaway code" },
];

const services = [
  {
    index: "01",
    tag: "Internal Systems",
    icon: <TerminalSquare size={22} strokeWidth={1.6} />,
    title: "Custom Tools Development",
    desc: "We build tailored software that replaces manual work and fragmented systems with tools that are easier to use, manage, and scale.",
    deliverables: ["Admin Portals", "SaaS MVPs", "Client Dashboards"],
  },
  {
    index: "02",
    tag: "AI & Integrations",
    icon: <Repeat size={22} strokeWidth={1.6} />,
    title: "Workflow Automation",
    desc: "We automate repetitive work and disconnected systems, helping teams work with fewer breakdowns and less manual effort.",
    deliverables: ["API Pipelines", "AI Workflows", "Data Sync"],
  },
  {
    index: "03",
    tag: "Intelligence & BI",
    icon: <PieChart size={22} strokeWidth={1.6} />,
    title: "Data & Analytics Tools",
    desc: "We create dashboards, reporting systems, and analytics tools that help businesses understand performance, monitor activity, and make better decisions.",
    deliverables: ["Live Telemetry", "Executive KPIs", "Audit Reporting"],
  },
  {
    index: "04",
    tag: "Unified Architecture",
    icon: <GitPullRequest size={22} strokeWidth={1.6} />,
    title: "Multi-Platform Solution",
    desc: "We develop connected systems across digital environments, helping products and operations stay aligned through growth.",
    deliverables: ["Web + Mobile", "Cloud Sync", "Unified APIs"],
  },
];

const seoFeatures = [
  {
    icon: <TextSearch size={20} strokeWidth={1.6} />,
    title: "SEO Tagging",
    detail: "Structured metadata, OpenGraph & JSON-LD schemas",
  },
  {
    icon: <Database size={20} strokeWidth={1.6} />,
    title: "Indexing Setup",
    detail: "XML sitemaps, crawl rules & clean canonicals",
  },
  {
    icon: <BarChart2 size={20} strokeWidth={1.6} />,
    title: "Analytics Integration",
    detail: "Conversion funnels, GA4 & event telemetry",
  },
  {
    icon: <Tag size={20} strokeWidth={1.6} />,
    title: "Google Tag",
    detail: "Clean Tag Manager setup & tracking governance",
  },
  {
    icon: <Share2 size={20} strokeWidth={1.6} />,
    title: "Technical Architecture",
    detail: "Semantic DOM, SSR readiness & scalable routing",
  },
  {
    icon: <Zap size={20} strokeWidth={1.6} />,
    title: "Performance Optimization",
    detail: "Core Web Vitals, edge caching & asset tuning",
  },
];

const whyUsBottom = [
  {
    index: "02",
    icon: <Sparkles size={19} strokeWidth={1.6} />,
    title: "Premium UI/UX",
    desc: "We design clean and intuitive interfaces",
  },
  {
    index: "03",
    icon: <SlidersHorizontal size={19} strokeWidth={1.6} />,
    title: "Tailored solutions",
    desc: "We give solutions aligned to specific business needs",
  },
  {
    index: "04",
    icon: <ShieldCheck size={19} strokeWidth={1.6} />,
    title: "Reliable support",
    desc: "We provide support for maintenance, upgrades and continuity",
  },
];

const guidelinesSteps = [
  {
    num: "01",
    title: "Selective Alignment",
    desc: "We review each application manually to confirm product direction, readiness, and mutual fit before engineering begins.",
  },
  {
    num: "02",
    title: "Sponsored Build",
    desc: "Your core web or e-commerce platform is engineered with zero upfront development charges so capital stays in your business.",
  },
  {
    num: "03",
    title: "Managed Continuity",
    desc: "Clean infrastructure, security updates, and predictable monthly hosting keep your launch stable as traffic grows.",
  },
];

const serviceFaqs = [
  {
    q: "What types of custom tools do you build?",
    a: "We engineer everything from internal administrative dashboards and client portals to comprehensive SaaS platforms and complex data-processing applications.",
  },
  {
    q: "How does your workflow automation service work?",
    a: "We audit your current manual processes, identify bottlenecks, and integrate APIs, AI-driven logic, and custom scripts to automate data entry, communication, and task management.",
  },
  {
    q: "Who is the SeedSpace™ program designed for?",
    a: "SeedSpace™ is tailored for early-stage startups and non-technical founders who need elite technical infrastructure, strategic guidance, and scalable MVP development without the overhead of an in-house engineering team.",
  },
  {
    q: "Do you handle the technical SEO and analytics setup?",
    a: "Yes. Every web platform we build includes robust technical SEO foundations, pre-configured analytics integration, optimized server-side rendering, and performance tuning for maximum discoverability.",
  },
  {
    q: "Do you provide long-term maintenance after launch?",
    a: "Absolutely. We view software as a living system. We offer continuous technical support, security auditing, and iterative refactoring to ensure your product scales reliably.",
  },
];

const seedSpacePerks = [
  "Zero Development Cost",
  "GEO & AEO AI Optimization",
  "Managed Hosting & Security",
  "WhatsApp & Payment Integration",
];

const requirementOptions = [
  { value: "Web Development", label: "Professional Website Development" },
  { value: "E-commerce Development", label: "E-commerce Store Development" },
  { value: "Web + E-commerce Development", label: "Web + E-commerce Development" },
  { value: "Custom Development", label: "Custom Development" },
];

export default function Service() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [submittedInfo, setSubmittedInfo] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [reqOpen, setReqOpen] = useState(false);

  const servicesRef = useRef(null);
  const seedSpaceRef = useRef(null);
  const businessInputRef = useRef(null);
  const reqDropdownRef = useRef(null);

  const [businessName, setBusinessName] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [requirementType, setRequirementType] = useState("");
  const [currentWebsite, setCurrentWebsite] = useState("");

  const openModal = useCallback(() => {
    setSubmittedInfo(null);
    setFieldErrors({});
    setReqOpen(false);
    setForm(true);
  }, []);

  const closeModal = useCallback(() => {
    if (loading) return;
    setReqOpen(false);
    setForm(false);
    setSubmittedInfo(null);
    setFieldErrors({});
  }, [loading]);

  useEffect(() => {
    if (window.location.hash !== "#seedspace-enroll") {
      return;
    }
    seedSpaceRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    const timer = window.setTimeout(() => {
      openModal();
    }, 500);
    return () => window.clearTimeout(timer);
  }, [openModal]);

  useEffect(() => {
    if (!form) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      businessInputRef.current?.focus();
    }, 80);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (reqOpen) {
          setReqOpen(false);
        } else {
          closeModal();
        }
      }
    };

    const handleOutsideClick = (event) => {
      if (
        reqDropdownRef.current &&
        !reqDropdownRef.current.contains(event.target)
      ) {
        setReqOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [form, reqOpen, closeModal]);

  const clearFieldError = (field) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleCardPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mx", `${x}px`);
    e.currentTarget.style.setProperty("--my", `${y}px`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedBusinessName = businessName.trim();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedTeamSize = teamSize.trim();
    const trimmedWebsite = currentWebsite.trim();

    const errors = {};
    if (!trimmedBusinessName) errors.businessName = "Business name is required";
    if (!trimmedName) errors.name = "Owner name is required";
    if (!trimmedPhone) errors.phone = "Phone number is required";
    if (!trimmedEmail) errors.email = "Email address is required";
    if (!trimmedTeamSize) errors.teamSize = "Team size is required";
    if (!requirementType) errors.requirementType = "Select a development scope";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (trimmedEmail && !emailRegex.test(trimmedEmail)) {
      errors.email = "Enter a valid email address";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      if (errors.email && Object.keys(errors).length === 1) {
        toast.error("Please enter a valid email address");
      } else {
        toast.error("Please fill all required fields");
      }
      return;
    }

    try {
      setLoading(true);
      setFieldErrors({});

      await axios.post(
        "https://nocapcode-backend.onrender.com/api/v1/job/seedSpace",
        {
          businessName: trimmedBusinessName,
          name: trimmedName,
          phone: trimmedPhone,
          email: trimmedEmail,
          teamSize: trimmedTeamSize,
          requirementType: requirementType,
          currentWebsite: trimmedWebsite,
        },
        { withCredentials: true }
      );

      toast.success("SeedSpace Application Submitted Successfully");

      setSubmittedInfo({
        businessName: trimmedBusinessName,
        name: trimmedName,
        email: trimmedEmail,
        requirementType,
      });

      setBusinessName("");
      setName("");
      setPhone("");
      setEmail("");
      setTeamSize("");
      setRequirementType("");
      setCurrentWebsite("");
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const faqSchemaData = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: serviceFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    }),
    []
  );

  return (
    <div className={styles.page}>
      <Navbar />

      <SEO
        title="Services | Custom Software, AI & Automation | NoCapCode™"
        description="NoCapCode provides custom software engineering, AI workflow automation, SaaS MVP development, and technical SEO architecture for modern businesses."
        canonicalUrl="https://nocapcode.cloud/services/"
      />

      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchemaData)}</script>
      </Helmet>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroGridBg} aria-hidden="true" />
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroHorizonRim} aria-hidden="true" />

        <div className={styles.heroContent}>
          <div className={styles.heroEyebrow}>
            <span className={styles.liveDot} />
            <span>Engineering &amp; Digital Systems</span>
          </div>

          <h1>
            We build software and systems for
            <br /> teams that value{" "}
            <span className={styles.serifAccent}>clarity</span> and{" "}
            <span className={styles.serifAccent}>reliability</span>.
          </h1>

          <p>
            NoCapCode helps businesses build usable software, custom tools,
            workflow systems, and websites that are stable, scalable, and
            designed to support real operations.
          </p>

          <div className={styles.heroActions}>
            <button
              type="button"
              className={styles.heroCta}
              onClick={() =>
                servicesRef.current?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <span>Explore our services</span>
              <ArrowUpRight size={17} strokeWidth={2.2} />
            </button>

            <button
              type="button"
              className={styles.heroSecondaryCta}
              onClick={() =>
                seedSpaceRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "center",
                })
              }
            >
              <span>SeedSpace™ Program</span>
              <span className={styles.ctaTag}>0 Dev Cost</span>
            </button>
          </div>

          <div className={styles.heroPillarBar}>
            {heroPillars.map((pillar) => (
              <div className={styles.heroPillarItem} key={pillar.num}>
                <span className={styles.pillarNum}>{pillar.num}</span>
                <div className={styles.pillarText}>
                  <strong>{pillar.title}</strong>
                  <span>{pillar.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className={styles.section} ref={servicesRef}>
        <div className={styles.sectionHeader}>
          <div className={styles.centerBadge}>
            <span className={styles.sectionBadge}>Our services</span>
          </div>
          <h2 className={styles.sectionTitle}>
            Systems engineered for{" "}
            <span className={styles.serifAccent}>real operations</span>
          </h2>
          <p className={styles.sectionSub}>
            From internal operational platforms to customer-facing software,
            every system is built to eliminate manual friction and scale cleanly.
          </p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((s) => (
            <div
              className={styles.serviceCard}
              key={s.index}
              onMouseMove={handleCardPointerMove}
            >
              <div className={styles.serviceCardTop}>
                <div className={styles.serviceIcon}>{s.icon}</div>
                <div className={styles.serviceMeta}>
                  <span className={styles.serviceTag}>{s.tag}</span>
                  <span className={styles.serviceNumber}>{s.index}</span>
                </div>
              </div>

              <h3>{s.title}</h3>
              <p>{s.desc}</p>

              <div className={styles.deliverableRow}>
                {s.deliverables.map((item) => (
                  <span className={styles.deliverableChip} key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.scopeCallout}>
          <span>Need help defining the right scope before writing code?</span>
          <Link to="/clarity" className={styles.scopeLink}>
            Start with Clarity
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* Website creation and SEO */}
      <section className={styles.seoSection}>
        <div className={styles.sectionHeader}>
          <div className={styles.centerBadge}>
            <span className={styles.sectionBadge}>Website creation</span>
          </div>
          <h2 className={styles.sectionTitle}>
            Platforms Designed for Visibility, Performance,
            <br />
            <span className={styles.serifAccent}>and Structure</span>
          </h2>
          <p className={styles.sectionSub}>
            Every website includes SEO, indexing, analytics, Google Tag,
            technical architecture, and performance optimization built to be
            discovered, measured, and scaled over time.
          </p>
        </div>

        <div className={styles.seoFrame}>
          <div className={styles.seoFrameBar}>
            <div className={styles.seoBarLeft}>
              <span className={styles.barDots} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className={styles.barLabel}>
                PLATFORM FOUNDATION · PRODUCTION STANDARD
              </span>
            </div>
            <div className={styles.seoBarBadges}>
              <span>Core Web Vitals</span>
              <span>Schema.org</span>
              <span>GA4 Ready</span>
            </div>
          </div>

          <div className={styles.seoGrid}>
            {seoFeatures.map((f, i) => (
              <div className={styles.seoItem} key={i}>
                <div className={styles.seoIcon}>{f.icon}</div>
                <span className={styles.seoItemTitle}>{f.title}</span>
                <p className={styles.seoItemDesc}>{f.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className={styles.whySection}>
        <div className={styles.sectionHeader}>
          <div className={styles.centerBadge}>
            <span className={styles.sectionBadge}>Why choose us</span>
          </div>
        </div>

        <div className={styles.whyGrid}>
          <div className={styles.whyTopRow}>
            <div className={styles.whyBlueCard}>
              <div className={styles.whyBluePattern} aria-hidden="true" />
              <div className={styles.whyBlueContent}>
                <span className={styles.whyBlueEyebrow}>
                  THE NOCAPCODE STANDARD
                </span>
                <h2>Why choose us?</h2>
                <p>
                  Senior product engineering, transparent decisions, and
                  long-term system ownership without agency bloat.
                </p>
                <Link to="/clarity" className={styles.whyBlueLink}>
                  <span>Start a project</span>
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>

            <div
              className={styles.whyDarkCard}
              onMouseMove={handleCardPointerMove}
            >
              <div className={styles.whyCardHead}>
                <span className={styles.whyCardIcon}>
                  <Layers size={19} strokeWidth={1.6} />
                </span>
                <span className={styles.whyCardNum}>01</span>
              </div>
              <h4>Scalable Systems</h4>
              <p>We build systems to grow with the organization</p>
            </div>
          </div>

          <div className={styles.whyBottomRow}>
            {whyUsBottom.map((w) => (
              <div
                className={styles.whyDarkCard}
                key={w.index}
                onMouseMove={handleCardPointerMove}
              >
                <div className={styles.whyCardHead}>
                  <span className={styles.whyCardIcon}>{w.icon}</span>
                  <span className={styles.whyCardNum}>{w.index}</span>
                </div>
                <h4>{w.title}</h4>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guidelines */}
      <section className={styles.guidelinesSection}>
        <div className={styles.guidelinesGlow} aria-hidden="true" />
        <div className={styles.guidelinesContent}>
          <div className={styles.centerBadge}>
            <span className={styles.sectionBadge}>Guidelines</span>
          </div>
          <h2 className={styles.guidelinesTitle}>
            We launched SeedSpace™, a selective program
            <br />
            that supports{" "}
            <span className={styles.serifAccent}>start-ups and founders</span>.
          </h2>
          <p className={styles.guidelinesSub}>
            We help you build the right foundation, create a strong online
            presence, and support them with the digital systems they need to
            grow with clarity and direction.
          </p>

          <div className={styles.guidelinesTrack}>
            {guidelinesSteps.map((step) => (
              <div className={styles.guidelineCard} key={step.num}>
                <span className={styles.guidelineNum}>{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SeedSpace */}
      <section
        className={styles.seedSection}
        id="seedspace-enroll"
        ref={seedSpaceRef}
      >
        <div className={styles.seedGlowLeft} aria-hidden="true" />
        <div className={styles.seedGlowRight} aria-hidden="true" />
        <div className={styles.seedTopBeam} aria-hidden="true" />

        <div className={styles.seedContainer}>
          <div className={styles.seedContent}>
            <div className={styles.seedBrandRow}>
              <img
                src="/seedspace/logo.png"
                alt="SeedSpace™"
                className={styles.seedLogoImg}
              />
              <span className={styles.seedTopBadge}>
                Selective Founder Program
              </span>
            </div>

            <div className={styles.seatsBadge}>
              <span className={styles.seatsPulse} />
              <span>Only 15 seats remaining for this quarter</span>
            </div>

            <h2>
              Launch your digital infrastructure
              <br />
              <span className={styles.serifAccent}>
                without development costs.
              </span>
            </h2>

            <p className={styles.seedDesc}>
              SeedSpace™ is a selective initiative sponsoring complete Web and
              E-commerce development for early-stage founders. Get an
              enterprise-grade platform built for free, paying only for managed
              hosting and security.
            </p>

            <div className={styles.seedPerks}>
              {seedSpacePerks.map((perk) => (
                <span className={styles.seedPerk} key={perk}>
                  <CheckCircle2 size={14} className={styles.perkCheck} />
                  <span>{perk}</span>
                </span>
              ))}
            </div>

            <div className={styles.seedPricingStrip}>
              <div className={styles.seedPriceItem}>
                <span className={styles.priceLabel}>Development Fee</span>
                <strong className={styles.priceValueHighlight}>
                  ₹0 · 100% Sponsored
                </strong>
              </div>
              <div className={styles.seedPriceDivider} aria-hidden="true" />
              <div className={styles.seedPriceItem}>
                <span className={styles.priceLabel}>Managed Web Hosting</span>
                <strong>From ₹299 / mo</strong>
              </div>
              <div className={styles.seedPriceDivider} aria-hidden="true" />
              <div className={styles.seedPriceItem}>
                <span className={styles.priceLabel}>Managed E-Commerce</span>
                <strong>From ₹599 / mo</strong>
              </div>
            </div>

            <div className={styles.seedCtaWrap}>
              <button
                type="button"
                className={styles.seedCta}
                onClick={openModal}
              >
                <span>Apply for SeedSpace™</span>
                <ArrowUpRight size={18} strokeWidth={2.2} />
              </button>
              <span className={styles.seedSlaNote}>
                <Clock size={13} />
                <span>2-minute application · Reviewed within 48 hours</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Services FAQ */}
      <section className={styles.faqSection}>
        <div className={styles.sectionHeader}>
          <div className={styles.centerBadge}>
            <span className={styles.sectionBadge}>FAQs</span>
          </div>
          <h2 className={styles.sectionTitle}>
            Questions, <span className={styles.serifAccent}>answered clearly</span>
          </h2>
          <p className={styles.sectionSub}>
            Everything you need to know about our custom engineering, technical
            SEO foundations, and the SeedSpace™ cohort.
          </p>
        </div>

        <div className={styles.faqList}>
          {serviceFaqs.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={item.q}
                className={`${styles.faqItem} ${isOpen ? styles.faqOpen : ""}`}
              >
                <button
                  type="button"
                  className={styles.faqTrigger}
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                >
                  <span className={styles.faqQuestionText}>{item.q}</span>
                  <span className={styles.faqChevron}>
                    <ChevronDown size={18} />
                  </span>
                </button>
                <div className={styles.faqPanel}>
                  <div className={styles.faqPanelInner}>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SeedSpace Application Overlay */}
      {form && (
        <div
          className={styles.modalRoot}
          role="dialog"
          aria-modal="true"
          aria-labelledby="seedspace-modal-title"
        >
          <div className={styles.modalBackdrop} aria-hidden="true" />
          <div className={styles.modalAmbientGlow} aria-hidden="true" />

          <button
            type="button"
            className={styles.modalCloseMobile}
            onClick={closeModal}
            aria-label="Close application form"
          >
            <X size={18} />
          </button>

          <div
            className={styles.modalOverlay}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                closeModal();
              }
            }}
          >
            <div className={styles.modalSheetWrap}>
              <div className={styles.modalSheet}>
                <div className={styles.modalTopBeam} aria-hidden="true" />

                <button
                  type="button"
                  className={styles.modalClose}
                  onClick={closeModal}
                  aria-label="Close application form"
                >
                  <span className={styles.escKey}>ESC</span>
                  <X size={18} />
                </button>

                <div className={styles.modalHeader}>
                  <h2 id="seedspace-modal-title">Apply for SeedSpace™</h2>
                </div>

                <div className={styles.modalMain}>
                  {submittedInfo ? (
                    <div className={styles.modalSuccessState}>
                      <div className={styles.successOrb}>
                        <Check size={28} strokeWidth={2.5} />
                      </div>
                      <h3>Application Submitted</h3>
                      <p>
                        We&apos;ve received your details for{" "}
                        <strong>{submittedInfo.businessName}</strong>.
                      </p>
                      <div className={styles.successActions}>
                        <button
                          type="button"
                          className={styles.modalSubmit}
                          onClick={closeModal}
                        >
                          <span>Close</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form
                      className={styles.modalForm}
                      onSubmit={handleSubmit}
                      noValidate
                    >
                      <div
                        className={`${styles.modalField} ${
                          fieldErrors.businessName ? styles.fieldInvalid : ""
                        }`}
                      >
                        <label htmlFor="seedspace-business">Business Name</label>
                        <div className={styles.inputShell}>
                          <Building2 size={16} className={styles.inputIcon} />
                          <input
                            ref={businessInputRef}
                            id="seedspace-business"
                            type="text"
                            name="businessName"
                            placeholder="Enter business name"
                            value={businessName}
                            onChange={(e) => {
                              setBusinessName(e.target.value);
                              clearFieldError("businessName");
                            }}
                            required
                          />
                        </div>
                        {fieldErrors.businessName && (
                          <span className={styles.errorText}>
                            {fieldErrors.businessName}
                          </span>
                        )}
                      </div>

                      <div
                        className={`${styles.modalField} ${
                          fieldErrors.name ? styles.fieldInvalid : ""
                        }`}
                      >
                        <label htmlFor="seedspace-owner">Owner Name</label>
                        <div className={styles.inputShell}>
                          <User size={16} className={styles.inputIcon} />
                          <input
                            id="seedspace-owner"
                            type="text"
                            name="ownerName"
                            placeholder="Enter full name"
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                              clearFieldError("name");
                            }}
                            required
                          />
                        </div>
                        {fieldErrors.name && (
                          <span className={styles.errorText}>
                            {fieldErrors.name}
                          </span>
                        )}
                      </div>

                      <div
                        className={`${styles.modalField} ${
                          fieldErrors.phone ? styles.fieldInvalid : ""
                        }`}
                      >
                        <label htmlFor="seedspace-phone">Phone Number</label>
                        <div className={styles.inputShell}>
                          <Phone size={16} className={styles.inputIcon} />
                          <input
                            id="seedspace-phone"
                            type="tel"
                            name="phone"
                            placeholder="Enter phone number"
                            value={phone}
                            onChange={(e) => {
                              setPhone(e.target.value);
                              clearFieldError("phone");
                            }}
                            required
                          />
                        </div>
                        {fieldErrors.phone && (
                          <span className={styles.errorText}>
                            {fieldErrors.phone}
                          </span>
                        )}
                      </div>

                      <div
                        className={`${styles.modalField} ${
                          fieldErrors.email ? styles.fieldInvalid : ""
                        }`}
                      >
                        <label htmlFor="seedspace-email">Email Address</label>
                        <div className={styles.inputShell}>
                          <Mail size={16} className={styles.inputIcon} />
                          <input
                            id="seedspace-email"
                            type="email"
                            name="email"
                            placeholder="Enter email address"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              clearFieldError("email");
                            }}
                            required
                          />
                        </div>
                        {fieldErrors.email && (
                          <span className={styles.errorText}>
                            {fieldErrors.email}
                          </span>
                        )}
                      </div>

                      <div
                        className={`${styles.modalField} ${
                          fieldErrors.teamSize ? styles.fieldInvalid : ""
                        }`}
                      >
                        <label htmlFor="seedspace-team">
                          Current Team Size
                        </label>
                        <div className={styles.inputShell}>
                          <Users size={16} className={styles.inputIcon} />
                          <input
                            id="seedspace-team"
                            type="text"
                            name="teamSize"
                            placeholder="Enter team size"
                            value={teamSize}
                            onChange={(e) => {
                              setTeamSize(e.target.value);
                              clearFieldError("teamSize");
                            }}
                            required
                          />
                        </div>
                        {fieldErrors.teamSize && (
                          <span className={styles.errorText}>
                            {fieldErrors.teamSize}
                          </span>
                        )}
                      </div>

                      <div className={styles.modalField}>
                        <label htmlFor="seedspace-website">
                          Current or Reference Website (Optional)
                        </label>
                        <div className={styles.inputShell}>
                          <Globe size={16} className={styles.inputIcon} />
                          <input
                            id="seedspace-website"
                            type="url"
                            name="currentWebsite"
                            placeholder="https://yourwebsite.com"
                            value={currentWebsite}
                            onChange={(e) => setCurrentWebsite(e.target.value)}
                          />
                        </div>
                      </div>

                      <div
                        className={`${styles.modalField} ${
                          fieldErrors.requirementType
                            ? styles.fieldInvalid
                            : ""
                        }`}
                      >
                        <label
                          id="seedspace-requirement-label"
                          htmlFor="seedspace-requirement"
                        >
                          Development Requirement
                        </label>

                        <div
                          className={styles.selectWrap}
                          ref={reqDropdownRef}
                        >
                          <button
                            id="seedspace-requirement"
                            type="button"
                            role="combobox"
                            aria-labelledby="seedspace-requirement-label"
                            aria-expanded={reqOpen}
                            aria-haspopup="listbox"
                            aria-controls="seedspace-requirement-listbox"
                            className={`${styles.modalSelectTrigger} ${
                              !requirementType ? styles.selectPlaceholder : ""
                            } ${reqOpen ? styles.selectTriggerOpen : ""}`}
                            onClick={() => setReqOpen((prev) => !prev)}
                          >
                            <Layers size={16} className={styles.inputIcon} />
                            <span className={styles.selectValueText}>
                              {requirementOptions.find(
                                (o) => o.value === requirementType
                              )?.label || "Select your requirement..."}
                            </span>
                            <ChevronDown
                              size={16}
                              className={`${styles.selectChevron} ${
                                reqOpen ? styles.selectChevronOpen : ""
                              }`}
                            />
                          </button>

                          {reqOpen && (
                            <ul
                              id="seedspace-requirement-listbox"
                              role="listbox"
                              aria-labelledby="seedspace-requirement-label"
                              className={styles.selectMenu}
                            >
                              {requirementOptions.map((opt) => {
                                const isSelected =
                                  requirementType === opt.value;
                                return (
                                  <li key={opt.value} role="presentation">
                                    <button
                                      type="button"
                                      role="option"
                                      aria-selected={isSelected}
                                      className={`${styles.selectOption} ${
                                        isSelected
                                          ? styles.selectOptionSelected
                                          : ""
                                      }`}
                                      onClick={() => {
                                        setRequirementType(opt.value);
                                        clearFieldError("requirementType");
                                        setReqOpen(false);
                                      }}
                                    >
                                      <span>{opt.label}</span>
                                      {isSelected && (
                                        <Check size={15} strokeWidth={2.4} />
                                      )}
                                    </button>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </div>

                        {fieldErrors.requirementType && (
                          <span className={styles.errorText}>
                            {fieldErrors.requirementType}
                          </span>
                        )}
                      </div>

                      <div className={styles.modalSubmitRow}>
                        <button
                          type="submit"
                          className={styles.modalSubmit}
                          disabled={loading}
                        >
                          {loading ? (
                            <>
                              <Loader2 size={18} className={styles.spinIcon} />
                              <span>Submitting...</span>
                            </>
                          ) : (
                            <>
                              <span>Submit Application</span>
                              <ArrowUpRight size={18} strokeWidth={2.2} />
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
