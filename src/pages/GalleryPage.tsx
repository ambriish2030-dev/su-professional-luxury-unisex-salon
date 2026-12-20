import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { ContactCtaBand } from '../components/ContactCtaBand';
import { RevealBlock } from '../components/RevealBlock';
import { SectionHeading } from '../components/SectionHeading';
import { GALLERY_ITEMS, SALON_INFO, type GalleryItem } from '../data/salonData';
import { usePageMeta } from '../hooks/usePageMeta';

type FilterGroup = GalleryItem['filterGroup'];

const FILTERS: FilterGroup[] = [
  'All',
  'Hair & Colour',
  'Bridal & Makeup',
  'Skin & Nails',
  "Men's Grooming",
  'Salon & Expertise',
];

export function GalleryPage() {
  usePageMeta({
    title: 'Gallery | S&U Professional Luxury Unisex Salon, Sanjauli, Shimla',
    description:
      'Browse illustrative editorial visuals for hair styling and colour, bridal and party makeup, nail art, skincare, men’s grooming, and salon interiors at S&U in Sanjauli, Shimla.',
  });

  const [activeFilter, setActiveFilter] = useState<FilterGroup>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const visibleItems = useMemo(
    () =>
      activeFilter === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.filterGroup === activeFilter),
    [activeFilter],
  );

  const filterCounts = useMemo(() => {
    const counts = new Map<FilterGroup, number>();
    for (const filter of FILTERS) {
      counts.set(
        filter,
        filter === 'All'
          ? GALLERY_ITEMS.length
          : GALLERY_ITEMS.filter((item) => item.filterGroup === filter).length,
      );
    }
    return counts;
  }, []);

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : undefined;

  // Keep the native <dialog> in sync with React state.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (lightboxIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (lightboxIndex === null && dialog.open) {
      dialog.close();
    }
  }, [lightboxIndex]);

  // Prevent the page behind the lightbox from scrolling.
  useEffect(() => {
    if (lightboxIndex === null) return;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = previousOverflow;
    };
  }, [lightboxIndex]);

  const closeLightbox = () => setLightboxIndex(null);

  const showAdjacent = (step: 1 | -1) => {
    setLightboxIndex((current) => {
      if (current === null || visibleItems.length === 0) return current;
      return (current + step + visibleItems.length) % visibleItems.length;
    });
  };

  const handleDialogKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      showAdjacent(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showAdjacent(-1);
    }
  };

  return (
    <>
      {/* Editorial Intro */}
      <section className="border-b border-warm-border bg-ivory">
        <div className="mx-auto max-w-editorial px-5 py-14 sm:px-8 md:py-20 lg:px-12">
          <SectionHeading
            as="h1"
            eyebrow="Gallery"
            title="Editorial visuals across hair, makeup, nails & grooming"
            description="A visual study of the service categories and the calm, contemporary aesthetic behind S&U. These images are illustrative editorial visuals, not photographs of the salon’s premises, team, or clients."
          />
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="bg-white">
        <div className="mx-auto max-w-editorial px-5 py-12 sm:px-8 md:py-16 lg:px-12">
          <RevealBlock>
            <div role="group" aria-label="Filter gallery by category" className="flex flex-wrap gap-2.5">
              {FILTERS.map((filter) => {
                const isActive = filter === activeFilter;
                return (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-sm border px-4 py-2 font-sans text-[15px] font-medium transition-colors duration-200 ${
                      isActive
                        ? 'border-espresso bg-espresso text-ivory'
                        : 'border-warm-border bg-ivory text-espresso hover:border-champagne'
                    }`}
                  >
                    <span>{filter}</span>
                    <span className={isActive ? 'text-champagne' : 'text-champagne-ink'}>
                      {filterCounts.get(filter)}
                    </span>
                  </button>
                );
              })}
            </div>

            <p aria-live="polite" className="mt-5 font-sans text-[15px] text-charcoal/80">
              Showing {visibleItems.length} of {GALLERY_ITEMS.length} images
            </p>
          </RevealBlock>

          <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {visibleItems.map((item, index) => {
              // On desktop (3 per row) a short final row of two images is widened to fill the row.
              const isWideTail = visibleItems.length % 3 === 2 && index >= visibleItems.length - 2;
              return (
                <li key={item.id} className={isWideTail ? 'lg:col-span-3' : 'lg:col-span-2'}>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`View larger image: ${item.title}`}
                    className="group block h-full w-full overflow-hidden rounded-sm border border-warm-border bg-ivory text-left transition-colors duration-200 hover:border-champagne"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-warm-border/30">
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading={index < 3 ? 'eager' : 'lazy'}
                        decoding="async"
                        className={`h-full w-full object-cover ${
                          item.focalPoint ?? 'object-center'
                        } transition-transform duration-500 ease-editorial group-hover:scale-[1.03] motion-reduce:transform-none`}
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-espresso/80 text-ivory opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                      >
                        <Maximize2 className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="p-5">
                      <p className="font-sans text-[14px] font-medium text-champagne-ink">{item.category}</p>
                      <h2 className="mt-1 font-serif text-[22px] font-medium leading-[1.2] text-espresso">
                        {item.title}
                      </h2>
                      <p className="mt-2 font-sans text-[15px] leading-[1.65] text-charcoal/85">
                        {item.caption}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>

          <p className="mt-8 max-w-3xl font-sans text-[14px] leading-[1.6] text-charcoal/75">
            {SALON_INFO.illustrativeNote}
          </p>
        </div>
      </section>

      <ContactCtaBand tone="dark" />

      {/* Lightbox (native dialog: focus trap, Esc to close, focus returns to the image button) */}
      <dialog
        ref={dialogRef}
        aria-labelledby="lightbox-title"
        onClose={closeLightbox}
        onKeyDown={handleDialogKeyDown}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeLightbox();
        }}
        className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 text-ivory backdrop:bg-espresso/90"
      >
        {activeItem && (
          <div
            className="flex h-full flex-col items-center justify-center gap-5 px-4 py-16 sm:px-10"
            onClick={(event) => {
              if (event.target === event.currentTarget) closeLightbox();
            }}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close image viewer"
              className="absolute right-4 top-4 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-ivory/30 text-ivory transition-colors hover:border-champagne hover:text-champagne"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <img
              src={activeItem.src}
              alt={activeItem.alt}
              className="max-h-[62vh] w-auto max-w-full rounded-sm object-contain"
            />

            <div className="max-w-2xl text-center">
              <p className="font-sans text-[14px] font-medium tracking-[0.14em] uppercase text-champagne">
                {activeItem.category}
              </p>
              <h2
                id="lightbox-title"
                className="mt-1 font-serif text-[26px] font-medium leading-[1.2] text-ivory sm:text-[30px]"
              >
                {activeItem.title}
              </h2>
              <p className="mt-2 font-sans text-[16px] leading-[1.65] text-ivory/85">{activeItem.caption}</p>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => showAdjacent(-1)}
                aria-label="Previous image"
                className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-sm border border-ivory/30 text-ivory transition-colors hover:border-champagne hover:text-champagne"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <p className="min-w-[72px] text-center font-sans text-[15px] text-ivory/85" aria-live="polite">
                {(lightboxIndex ?? 0) + 1} / {visibleItems.length}
              </p>
              <button
                type="button"
                onClick={() => showAdjacent(1)}
                aria-label="Next image"
                className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-sm border border-ivory/30 text-ivory transition-colors hover:border-champagne hover:text-champagne"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
