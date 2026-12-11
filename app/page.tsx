"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/lib/language-context";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { BlogCard } from "@/components/blog/BlogCard";
import { Icon } from "@/components/ui/Icon";
import { categories } from "@/data/categories";
import { blogPosts } from "@/data/blogs";
import { products } from "@/data/products";
import kathaImage from "../public/images/katha.png";

const HERO_SLIDE_IMAGES = ["/images/heroimage.png", "/images/shower.png"] as const;
const PRODUCT_SHOWCASE_IDS = [
  "wall-mounted-basin",
  "bathroom-mixer-set",
  "floor-tiles-collection",
  "water-pump-range",
  "construction-machinery",
];
const NEW_ARRIVAL_SLIDES = [
  { title: ["Water", "Closets"], type: "video" },
  {
    title: ["Wash", "Basins"],
    type: "image",
    src: "/images/wash.png",
    alt: "Modern wash basins in a bathroom display",
  },
  {
    title: ["Bath", "Top"],
    type: "image",
    src: "/images/bathtop.png",
    alt: "Modern freestanding bathtub with illuminated water jets",
  },
] as const;
const productShowcaseProducts = PRODUCT_SHOWCASE_IDS.flatMap((productId) =>
  products.filter((product) => product.id === productId)
);
const BRANDS_WE_WORK_WITH = [
  { name: "Cera", src: "/images/brands/cera.png", width: 411, height: 122 },
  { name: "Somany", src: "/images/brands/somany.png", width: 663, height: 185 },
  { name: "Bencardo", src: "/images/brands/bencardo.png", width: 200, height: 35 },
  { name: "Jaquar", src: "/images/brands/jaquar.png", width: 283, height: 272 },
  { name: "Parryware", src: "/images/brands/parryware.png", width: 391, height: 248 },
] as const;

export default function Home() {
  const [activeShowcaseIndex, setActiveShowcaseIndex] = useState(0);
  const [activeArrivalIndex, setActiveArrivalIndex] = useState(0);
  const [isArrivalVisible, setIsArrivalVisible] = useState(false);
  const [heroStage, setHeroStage] = useState<"video" | "tiles-image" | "shower-image">("video");
  const [heroVideoLoading, setHeroVideoLoading] = useState(true);
  const [heroSlidesReady, setHeroSlidesReady] = useState(false);
  const [heroWaitingForSlides, setHeroWaitingForSlides] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const heroVideoEndedRef = useRef(false);
  const videoRevealRef = useRef<HTMLElement>(null);
  const showcaseVideoRef = useRef<HTMLVideoElement>(null);
  const dreamBathroomImageRef = useRef<HTMLDivElement>(null);
  const activeArrivalIndexRef = useRef(activeArrivalIndex);
  
  const { isNepali, t } = useLanguage();

  useEffect(() => {
    activeArrivalIndexRef.current = activeArrivalIndex;
  }, [activeArrivalIndex]);

  useEffect(() => {
    const section = videoRevealRef.current;
    const video = showcaseVideoRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const REVEAL_DURATION = 1400;
    let playTimeoutId = 0;
    let revealed = false;

    const playVideo = () => {
      if (!video || activeArrivalIndexRef.current !== 0) return;
      void video.play().catch((error: unknown) => {
        console.error("Failed to play the showcase video.", error);
      });
    };

    const resetVideo = () => {
      if (!video) return;
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        /* ignore reset errors while metadata loads */
      }
    };

    if (prefersReducedMotion) {
      section.classList.add("is-revealed");
      playVideo();
      return () => resetVideo();
    }

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      window.clearTimeout(playTimeoutId);
      section.classList.add("is-revealed");
      setIsArrivalVisible(true);
      resetVideo();
      playTimeoutId = window.setTimeout(playVideo, REVEAL_DURATION);
    };

    const hide = () => {
      if (!revealed) return;
      revealed = false;
      window.clearTimeout(playTimeoutId);
      section.classList.remove("is-revealed");
      setIsArrivalVisible(false);
      resetVideo();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.35) reveal();
          else hide();
        });
      },
      { threshold: [0, 0.35, 0.75] }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      window.clearTimeout(playTimeoutId);
    };
  }, []);

  useEffect(() => {
    const image = dreamBathroomImageRef.current;
    if (
      !image ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(max-width: 768px)").matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;

        image.classList.add("is-revealing");
        image.addEventListener(
          "animationend",
          () => image.classList.remove("is-revealing"),
          { once: true }
        );
        observer.disconnect();
      },
      { threshold: 0.2 }
    );

    observer.observe(image);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const scrollToNextSection = (event: KeyboardEvent) => {
      if (event.key !== "ArrowDown" || event.defaultPrevented) return;

      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.closest("input, textarea, select, button, a, [contenteditable='true']")
      ) {
        return;
      }

      const stops = [
        document.querySelector<HTMLElement>(".hero-video-hero"),
        document.getElementById("products"),
        document.querySelector<HTMLElement>(".video-reveal-section"),
        document.getElementById("dream-bathroom"),
      ].filter((element): element is HTMLElement => Boolean(element));

      if (stops.length < 2) return;

      const focusLine = window.innerHeight * 0.4;
      let currentIndex = -1;
      stops.forEach((stop, index) => {
        const bounds = stop.getBoundingClientRect();
        if (bounds.top <= focusLine && bounds.bottom > 0) currentIndex = index;
      });

      const nextStop = stops[currentIndex + 1];
      if (!nextStop) return;

      event.preventDefault();
      nextStop.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    window.addEventListener("keydown", scrollToNextSection);
    return () => window.removeEventListener("keydown", scrollToNextSection);
  }, []);

  useEffect(() => {
    if (productShowcaseProducts.length < 2) return;

    const timeoutId = window.setTimeout(() => {
      setActiveShowcaseIndex(
        (currentIndex) => (currentIndex + 1) % productShowcaseProducts.length
      );
    }, 3000);

    return () => window.clearTimeout(timeoutId);
  }, [activeShowcaseIndex]);

  useEffect(() => {
    if (
      !isArrivalVisible ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setActiveArrivalIndex(
        (currentIndex) => (currentIndex + 1) % NEW_ARRIVAL_SLIDES.length
      );
    }, 5000);

    return () => window.clearTimeout(timeoutId);
  }, [activeArrivalIndex, isArrivalVisible]);

  useEffect(() => {
    const video = showcaseVideoRef.current;
    if (!video) return;

    if (
      activeArrivalIndex === 0 &&
      videoRevealRef.current?.classList.contains("is-revealed")
    ) {
      void video.play().catch((error: unknown) => {
        console.error("Failed to play the showcase video.", error);
      });
    } else if (activeArrivalIndex !== 0) {
      video.pause();
    }
  }, [activeArrivalIndex]);

  useEffect(() => {
    let isMounted = true;

    Promise.all(
      HERO_SLIDE_IMAGES.map(
        (src) =>
          new Promise<void>((resolve) => {
            const image = new window.Image();
            image.onload = () => resolve();
            image.onerror = () => {
              console.error(`Failed to preload hero slide image: ${src}`);
              resolve();
            };
            image.src = src;
          })
      )
    ).then(() => {
      if (!isMounted) return;

      setHeroSlidesReady(true);
      if (heroVideoEndedRef.current) {
        setHeroWaitingForSlides(false);
        setHeroVideoLoading(false);
        setHeroStage("tiles-image");
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const restartHeroVideo = () => {
      heroVideoEndedRef.current = false;
      setHeroWaitingForSlides(false);
      setHeroVideoLoading(false);
      setHeroStage("video");

      const video = heroVideoRef.current;
      if (!video) return;

      video.currentTime = 0;
      void video.play().catch((error: unknown) => {
        console.error("Failed to restart the hero video.", error);
      });
    };

    window.addEventListener("msttl:restart-hero", restartHeroVideo);
    return () => window.removeEventListener("msttl:restart-hero", restartHeroVideo);
  }, []);

  useEffect(() => {
    if (heroStage === "video") return;

    const timeoutId = window.setTimeout(() => {
      if (heroStage === "tiles-image") {
        setHeroStage("shower-image");
        return;
      }

      setHeroVideoLoading(true);
      setHeroWaitingForSlides(false);
      heroVideoEndedRef.current = false;
      setHeroStage("video");
      const video = heroVideoRef.current;
      if (video) {
        video.currentTime = 0;
        void video.play().catch((error: unknown) => {
          console.error("Failed to restart the hero video.", error);
        });
      }
    }, 5000);

    return () => window.clearTimeout(timeoutId);
  }, [heroStage]);
  
  const activeHeroIndicatorLoading = heroStage !== "video" || heroVideoLoading;
  const heroSlideDestination =
    heroStage === "tiles-image"
      ? {
          href: "/products/tiles",
          label: isNepali ? "टायल्स हेर्नुहोस्" : "Explore tiles",
        }
      : heroStage === "shower-image"
        ? {
            href: "/products/showers",
            label: isNepali ? "शावर हेर्नुहोस्" : "Explore showers",
          }
        : {
            href: "/products/faucets",
            label: isNepali ? "धाराहरू हेर्नुहोस्" : "Explore faucets",
          };
  const innovationFeatures = [
    {
      icon: "waterSaving",
      title: t.innovationWaterSaving,
      body: t.innovationWaterSavingBody,
    },
    {
      icon: "smartControls",
      title: t.innovationSmartControls,
      body: t.innovationSmartControlsBody,
    },
    {
      icon: "advancedFinishes",
      title: t.innovationAdvancedFinishes,
      body: t.innovationAdvancedFinishesBody,
    },
    {
      icon: "sustainableManufacturing",
      title: t.innovationSustainable,
      body: t.innovationSustainableBody,
    },
  ] as const;
  const activeNewArrival = NEW_ARRIVAL_SLIDES[activeArrivalIndex];

  return <main className="home-page">
    <SiteHeader />
    
    <section className="hero hero-video-hero" id="home">
      <div className="hero-video-layer" aria-hidden="true">
        <video
          ref={heroVideoRef}
          className="hero-background-video"
          autoPlay={heroStage === "video"}
          muted
          playsInline
          preload="metadata"
          tabIndex={-1}
          onCanPlay={() => setHeroVideoLoading(false)}
          onPlay={(event) => {
            setHeroVideoLoading(false);
            event.currentTarget
              .closest<HTMLElement>(".hero-video-hero")
              ?.style.setProperty("--video-progress", "0%");
          }}
          onPlaying={() => setHeroVideoLoading(false)}
          onWaiting={() => setHeroVideoLoading(true)}
          onTimeUpdate={(event) => {
            const { currentTime, duration } = event.currentTarget;
            if (Number.isFinite(duration) && duration > 0) {
              const hero = event.currentTarget.closest<HTMLElement>(".hero-video-hero");
              hero?.style.setProperty(
                "--video-progress",
                `${(currentTime / duration) * 100}%`
              );
            }
          }}
          onEnded={(event) => {
            event.currentTarget.pause();
            heroVideoEndedRef.current = true;
            if (heroSlidesReady) {
              setHeroVideoLoading(false);
              setHeroStage("tiles-image");
            } else {
              setHeroVideoLoading(true);
              setHeroWaitingForSlides(true);
            }
            event.currentTarget
              .closest<HTMLElement>(".hero-video-hero")
              ?.style.setProperty("--video-progress", "100%");
          }}
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
      </div>
      <div
        className={`hero-poster-image${heroStage !== "video" ? " is-visible" : ""}${heroStage === "shower-image" ? " is-shower" : ""}`}
        aria-hidden="true"
      />
      <div className="hero-video-shade" aria-hidden="true" />
      <Link
        href={heroSlideDestination.href}
        className="hero-slide-link"
        aria-label={heroSlideDestination.label}
      />
      <div key={heroStage} className="hero-caption">
        {heroStage === "tiles-image" ? (
          <>
            <p>Explore</p>
            <h1>
              <span>Tiles &amp; Surfaces</span>
            </h1>
          </>
        ) : heroStage === "shower-image" ? (
          <>
            <p>Explore</p>
            <h1>
              <span>Shower Collection</span>
            </h1>
          </>
        ) : (
          <>
            <p>Explore</p>
            <h1>
              <span>Italian Collection</span>
              <span>Faucets</span>
            </h1>
          </>
        )}
      </div>
      <div
        className={`hero-indicators${heroStage !== "video" ? " is-poster" : ""}`}
        role="img"
        aria-label={
          heroStage === "tiles-image"
            ? "Tiles and surfaces image displayed"
            : heroStage === "shower-image"
              ? "Shower image displayed"
            : heroWaitingForSlides
              ? "Loading collection images"
              : heroVideoLoading
                ? "Loading collection video"
              : "Collection video playing"
        }
      >
        {(["video", "tiles-image", "shower-image"] as const).map((stage) => (
          <span
            key={stage}
            className={
              heroStage === stage
                ? `hero-loading-ring${activeHeroIndicatorLoading ? " is-loading" : ""}`
                : "hero-indicator-dot"
            }
            aria-hidden="true"
          />
        ))}
      </div>
    </section>
    
    <section className="section categories-section product-showcase-section" id="products">
      <div className="shell product-showcase-layout">
        <div className="product-showcase-copy">
          <p className="eyebrow">PRODUCT RANGE</p>
          <h2>
            {isNepali ? "उत्पादन श्रेणीहरू अन्वेषण गर्नुहोस्" : "Explore Product Categories"}
          </h2>
          <p>
            {isNepali
              ? "ग्राहकहरूले विश्वास र माया गरेका उत्कृष्ट तथा धेरै बिक्री हुने उत्पादनहरू।"
              : "Top-rated, best-selling products trusted and loved by our customers."}
          </p>
          <div className="product-showcase-pagination" aria-label="Choose a featured product">
            {productShowcaseProducts.map((product, index) => (
              <button
                key={product.id}
                type="button"
                className={index === activeShowcaseIndex ? "is-active" : ""}
                aria-label={`Show ${product.name}`}
                aria-current={index === activeShowcaseIndex ? "true" : undefined}
                aria-controls="product-showcase-carousel"
                onClick={() => setActiveShowcaseIndex(index)}
              />
            ))}
          </div>
          <Link href="/products" className="text-link product-showcase-all">
            View all categories <Icon name="arrow" size={18} />
          </Link>
        </div>

        <div
          className="product-showcase-viewport"
          id="product-showcase-carousel"
          role="region"
          aria-label="Featured products"
          aria-live="off"
        >
          {productShowcaseProducts.map((product, index) => {
            const relativePosition =
              (index - activeShowcaseIndex + productShowcaseProducts.length) %
              productShowcaseProducts.length;
            const positionClass =
              relativePosition === 0
                ? "is-active"
                : relativePosition === 1
                  ? "is-next"
                  : relativePosition === 2
                    ? "is-after"
                    : relativePosition === productShowcaseProducts.length - 1
                      ? "is-previous"
                      : "is-hidden";
            const category = categories.find(
              (item) => item.id === product.categoryId
            );
            const categoryName = category
              ? isNepali
                ? category.nepali
                : category.name
              : product.category;

            return (
              <Link
                key={product.id}
                href={`/products/${product.categoryId}`}
                className={`product-showcase-card ${positionClass}`}
                aria-label={`${product.name}. View ${categoryName} category`}
                aria-hidden={relativePosition > 2}
                tabIndex={relativePosition <= 2 ? 0 : -1}
              >
                <span className="product-showcase-image">
                  <img src={product.image} alt={product.name} loading="eager" />
                </span>
                <span className="product-showcase-caption">
                  <small>{categoryName}</small>
                  <strong>{product.name}</strong>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>

    <section
      className="video-reveal-section"
      id="featured"
      ref={videoRevealRef}
      aria-labelledby="new-arrivals-heading"
    >
      <div className="video-reveal-frame">
        <video
          ref={showcaseVideoRef}
          className={`video-reveal-video${activeArrivalIndex === 0 ? " is-active" : ""}`}
          src="/videos/new.mp4"
          aria-hidden="true"
          muted
          loop
          playsInline
          preload="auto"
          tabIndex={-1}
        />
        {NEW_ARRIVAL_SLIDES.map((slide, index) =>
          slide.type === "image" ? (
            <Image
              key={slide.src}
              className={`video-reveal-image${activeArrivalIndex === index ? " is-active" : ""}`}
              src={slide.src}
              alt={slide.alt}
              aria-hidden={activeArrivalIndex !== index}
              fill
              sizes="100vw"
              loading="lazy"
            />
          ) : null
        )}
        <div className="video-reveal-caption">
          <p className="video-reveal-caption-eyebrow">New Arrivals</p>
          <h2 className="video-reveal-caption-title" id="new-arrivals-heading">
            {activeNewArrival.title.map((word) => (
              <span key={word}>{word}</span>
            ))}
          </h2>
        </div>
        <div className="new-arrival-pagination" aria-label="Choose a new arrival">
          {NEW_ARRIVAL_SLIDES.map((slide, index) => (
            <button
              key={slide.title.join(" ")}
              type="button"
              className={index === activeArrivalIndex ? "is-active" : ""}
              aria-label={`Show ${slide.title.join(" ")}`}
              aria-current={index === activeArrivalIndex ? "true" : undefined}
              onClick={() => setActiveArrivalIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>

    <section className="dream-bathroom-section section" id="dream-bathroom">
      <div className="shell dream-bathroom-layout">
        <div className="dream-bathroom-image" ref={dreamBathroomImageRef}>
          <Image
            src="/images/premium.png"
            alt="A premium marble bathroom with a freestanding bathtub and double vanity"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className="dream-bathroom-copy">
          <h2>{isNepali ? "तपाईंको सपनाको बाथरुम डिजाइन गर्नुहोस्" : "Dream Bathroom Designs"}</h2>
          <p>
            {isNepali
              ? "आफ्नो ठाउँलाई दक्षता, आराम र सुविधाका लागि डिजाइन गरिएका नवीनतम उत्पादनहरूद्वारा स्मार्ट बनाउनुहोस्।"
              : "Transform your space into a smart space with the latest products designed for efficiency, comfort, and convenience."}
          </p>
          <Link href="/products/bathroom-fittings" className="button button-copper dream-bathroom-button">
            {isNepali ? "अन्वेषण गर्नुहोस्" : "EXPLORE"} <Icon name="arrow" size={17} />
          </Link>
        </div>
      </div>
    </section>

    <section className="section blog-preview-section" aria-labelledby="home-blogs-heading">
      <div className="shell">
        <div className="blog-preview-heading">
          <h2 id="home-blogs-heading">{t.blogs}</h2>
          <Link href="/blogs" className="blog-view-all">
            {t.viewAllBlogs} <Icon name="arrow" size={17} />
          </Link>
        </div>
        <div className="blog-preview-grid">
          {blogPosts.slice(0, 3).map((post) => (
            <BlogCard key={post.slug} post={post} compact />
          ))}
        </div>
      </div>
    </section>

    <section className="section our-story-section" aria-labelledby="home-story-heading">
      <div className="shell our-story-layout">
        <div className="our-story-image">
          <Image
            src={kathaImage}
            alt="Bathroom fittings displayed in a showroom"
            fill
            sizes="(max-width: 760px) 100vw, 42vw"
          />
        </div>
        <div className="our-story-copy">
          <h2 id="home-story-heading">{t.ourStoryTitle}</h2>
          <p>{t.ourStoryBody}</p>
          <Link href="/about" className="button button-copper our-story-link">
            {t.aboutMsttl} <Icon name="arrow" size={17} />
          </Link>
        </div>
      </div>
    </section>

    <section className="section brands-strip-section" aria-labelledby="home-brands-heading">
      <div className="shell">
        <h2 id="home-brands-heading">
          {isNepali ? "हाम्रा ब्रान्ड साझेदारहरू" : "Our Brand Partners"}
        </h2>
        <div className="brands-strip">
          {BRANDS_WE_WORK_WITH.map((brand) => (
            <span className="brands-strip-mark" key={brand.name}>
              <Image
                src={brand.src}
                alt={brand.name}
                width={brand.width}
                height={brand.height}
                className={`brands-strip-logo brands-strip-logo--${brand.name.toLowerCase()}`}
              />
            </span>
          ))}
        </div>
      </div>
    </section>

    <section className="innovation-section" aria-labelledby="innovation-heading">
      <div className="shell innovation-layout">
        <h2 id="innovation-heading">{t.innovationTitle}</h2>
        <div className="innovation-features">
          {innovationFeatures.map((feature) => (
            <article className="innovation-feature" key={feature.title}>
              <Icon name={feature.icon} size={48} />
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <SiteFooter />
    <FloatingActions />
  </main>;
}
