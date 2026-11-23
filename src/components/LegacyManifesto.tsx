import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

// Modular per-block font slots so each block's typeface can be swapped independently
const BLOCK_FONTS = {
  mainHeading: "font-manifesto-heading",
  openingLead: "font-manifesto-serif",
  reflection: "font-manifesto-serif",
  bodyParagraphs: "font-manifesto-serif",
  pauseStatement: "font-manifesto-heading",
  closingLegacy: "font-manifesto-serif",
} as const;

interface AvailabilityFormState {
  names: string;
  weddingDate: string;
  location: string;
  contact: string;
  notes: string;
}

const INITIAL_FORM: AvailabilityFormState = {
  names: "",
  weddingDate: "",
  location: "",
  contact: "",
  notes: "",
};

export function LegacyManifesto() {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<AvailabilityFormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalOpen]);

  const openModal = () => {
    setError(null);
    setSubmitted(false);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.names.trim() || !form.weddingDate.trim() || !form.contact.trim()) {
      setError("Please enter your names, wedding date, and email or phone number.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <section
      id="what-we-create"
      aria-labelledby="manifesto-heading"
      className="relative w-full bg-[#FFFFFF] text-[#111111] border-t border-[#111111]/8 py-24 sm:py-32 md:py-40 px-5 sm:px-10 selection:bg-[#8A6D3B]/15 selection:text-[#111111]"
    >
      <div className="max-w-[660px] mx-auto text-center">
        {/* Block 1: Centered 3-Line Uppercase Heading (Antique Bronze-Gold, No Vogue Font) */}
        <h2
          id="manifesto-heading"
          className={`${BLOCK_FONTS.mainHeading} font-medium uppercase text-[#8A6D3B] text-[clamp(17px,5.2vw,26px)] sm:text-[26px] md:text-[32px] leading-[1.45] tracking-[0.06em] sm:tracking-[0.14em]`}
        >
          <span className="block whitespace-nowrap">WHAT WE CREATE FOR YOU</span>
          <span className="block whitespace-nowrap">&amp; WHAT YOU&apos;LL</span>
          <span className="block whitespace-nowrap">ACTUALLY COME BACK FOR</span>
        </h2>

        {/* Block 2: Primary Centered Italic Lead */}
        <p
          className={`mt-14 sm:mt-16 md:mt-20 ${BLOCK_FONTS.openingLead} italic font-medium text-[#111111] text-[23px] sm:text-[28px] md:text-[31px] leading-[1.48] max-w-[560px] mx-auto text-balance`}
        >
          <span className="block">
            Ten years from now, you will not think about the venue.
          </span>
          <span className="block mt-1">
            You may not even remember every detail of the dress.
          </span>
        </p>

        {/* Block 3: Secondary Reflection (matched to upright body paragraph typography) */}
        <p
          className={`mt-10 sm:mt-12 md:mt-14 ${BLOCK_FONTS.reflection} font-normal text-[#222222] text-[15.5px] sm:text-[17px] leading-[1.85] max-w-[610px] mx-auto`}
        >
          What you will reach for — on anniversaries, on ordinary Tuesdays when you need to feel
          something, on the days your children are old enough to ask what it was like — is the work
          we leave behind.
        </p>

        {/* Block 4: Two Centered Upright Reading Paragraphs */}
        <div
          className={`mt-14 sm:mt-16 md:mt-20 space-y-7 sm:space-y-8 ${BLOCK_FONTS.bodyParagraphs} font-normal text-[#222222] text-[15.5px] sm:text-[17px] leading-[1.85] max-w-[610px] mx-auto`}
        >
          <p>
            We create photographs that hold the weight of the real moments. The ones that happened
            between the scheduled ones. The ones nobody organised or directed or asked for — that
            simply occurred, because the people who love you were all in the same place at the same
            time, and that kind of gravity creates its own light.
          </p>

          <p>
            We create films that put you back inside the day. Not a version of it. The day itself —
            the sounds, the feeling, the faces of every single person who came to witness the
            beginning of your life together.
          </p>
        </div>

        {/* Block 5: Centered Prominent Pause Statement (Antique Bronze-Gold, No Vogue Font) */}
        <p
          className={`mt-16 sm:mt-20 md:mt-24 ${BLOCK_FONTS.pauseStatement} font-semibold text-[#8A6D3B] text-[28px] sm:text-[34px] md:text-[38px] leading-[1.22] max-w-[540px] mx-auto text-balance`}
        >
          We don&apos;t create content for feeds.
        </p>

        {/* Block 6: Centered Closing Italic Legacy Statement */}
        <p
          className={`mt-12 sm:mt-14 md:mt-16 ${BLOCK_FONTS.closingLegacy} italic font-medium text-[#111111] text-[22px] sm:text-[26px] md:text-[29px] leading-[1.48] max-w-[580px] mx-auto text-balance`}
        >
          We create the thing your grandchildren will sit with, long after you&apos;re gone, and
          feel the full weight of who their family was.
        </p>

        {/* Centered CTA Button: Check Availability */}
        <div className="mt-12 sm:mt-14 md:mt-16 flex justify-center">
          <button
            type="button"
            onClick={openModal}
            className="inline-flex items-center justify-center bg-[#111111] hover:bg-[#8A6D3B] text-[#FFFFFF] px-8 py-3.5 sm:px-10 sm:py-4 rounded-none font-sans text-[11px] sm:text-[12px] tracking-[0.26em] uppercase transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#111111] focus-visible:outline-offset-4"
          >
            Check Availability
          </button>
        </div>
      </div>

      {/* Editorial Availability Inquiry Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="availability-modal-title"
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-[2px] px-4 py-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[520px] bg-[#FFFFFF] text-[#111111] px-6 py-8 sm:px-10 sm:py-10 border border-[#111111]/12 text-left my-auto"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close availability inquiry form"
              className="absolute top-4 right-4 sm:top-5 sm:right-5 w-10 h-10 flex items-center justify-center text-[#111111]/60 hover:text-[#111111] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>

            {submitted ? (
              <div className="py-6 text-center">
                <p className="font-sans text-[10px] tracking-[0.28em] uppercase text-[#8A6D3B]">
                  Inquiry Received
                </p>
                <h3
                  id="availability-modal-title"
                  className="mt-3 font-manifesto-heading text-[26px] sm:text-[30px] leading-[1.2] text-[#111111]"
                >
                  Thank You, {form.names.trim()}
                </h3>
                <p className="mt-4 font-manifesto-serif text-[15px] leading-[1.75] text-[#444444]">
                  We have noted your celebration for{" "}
                  <span className="text-[#111111] font-medium">{form.weddingDate}</span>
                  {form.location.trim() ? ` in ${form.location.trim()}` : ""}. Our team will check
                  our calendar and respond shortly at{" "}
                  <span className="text-[#111111] font-medium">{form.contact.trim()}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(INITIAL_FORM);
                    closeModal();
                  }}
                  className="mt-8 inline-flex items-center justify-center bg-[#111111] hover:bg-[#8A6D3B] text-[#FFFFFF] px-8 py-3 font-sans text-[11px] tracking-[0.24em] uppercase transition-colors duration-200 cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <div>
                <p className="font-sans text-[10px] tracking-[0.28em] uppercase text-[#8A6D3B]">
                  90&apos;s Frame · Commissions
                </p>
                <h3
                  id="availability-modal-title"
                  className="mt-2 font-manifesto-heading text-[26px] sm:text-[30px] leading-[1.2] text-[#111111]"
                >
                  Check Availability
                </h3>
                <p className="mt-2 font-manifesto-serif italic text-[14.5px] leading-[1.6] text-[#555555]">
                  Share your wedding dates and location — we take on a limited number of weddings
                  each season across India, Dubai, and worldwide.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  <div>
                    <label
                      htmlFor="avail-names"
                      className="block font-sans text-[10px] tracking-[0.22em] uppercase text-[#111111]/65 mb-1.5"
                    >
                      Couple&apos;s Names *
                    </label>
                    <input
                      id="avail-names"
                      type="text"
                      value={form.names}
                      onChange={(e) => setForm((f) => ({ ...f, names: e.target.value }))}
                      placeholder="e.g. Aanya & Kabir"
                      className="w-full border-b border-[#111111]/25 focus:border-[#8A6D3B] bg-transparent py-2 font-manifesto-serif text-[15px] text-[#111111] placeholder:text-[#111111]/35 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="avail-date"
                        className="block font-sans text-[10px] tracking-[0.22em] uppercase text-[#111111]/65 mb-1.5"
                      >
                        Wedding Date(s) *
                      </label>
                      <input
                        id="avail-date"
                        type="date"
                        value={form.weddingDate}
                        onChange={(e) => setForm((f) => ({ ...f, weddingDate: e.target.value }))}
                        className="w-full border-b border-[#111111]/25 focus:border-[#8A6D3B] bg-transparent py-2 font-manifesto-serif text-[15px] text-[#111111] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="avail-location"
                        className="block font-sans text-[10px] tracking-[0.22em] uppercase text-[#111111]/65 mb-1.5"
                      >
                        City / Venue
                      </label>
                      <input
                        id="avail-location"
                        type="text"
                        value={form.location}
                        onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                        placeholder="e.g. Udaipur / Dubai"
                        className="w-full border-b border-[#111111]/25 focus:border-[#8A6D3B] bg-transparent py-2 font-manifesto-serif text-[15px] text-[#111111] placeholder:text-[#111111]/35 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="avail-contact"
                      className="block font-sans text-[10px] tracking-[0.22em] uppercase text-[#111111]/65 mb-1.5"
                    >
                      Email or Phone Number *
                    </label>
                    <input
                      id="avail-contact"
                      type="text"
                      value={form.contact}
                      onChange={(e) => setForm((f) => ({ ...f, contact: e.target.value }))}
                      placeholder="you@example.com or +91 ..."
                      className="w-full border-b border-[#111111]/25 focus:border-[#8A6D3B] bg-transparent py-2 font-manifesto-serif text-[15px] text-[#111111] placeholder:text-[#111111]/35 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="avail-notes"
                      className="block font-sans text-[10px] tracking-[0.22em] uppercase text-[#111111]/65 mb-1.5"
                    >
                      Tell Us About Your Celebration
                    </label>
                    <textarea
                      id="avail-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                      placeholder="Number of events, photography & film preferences..."
                      className="w-full border-b border-[#111111]/25 focus:border-[#8A6D3B] bg-transparent py-2 font-manifesto-serif text-[15px] text-[#111111] placeholder:text-[#111111]/35 focus:outline-none resize-none transition-colors"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="font-sans text-[12px] text-[#8F3D3D]">
                      {error}
                    </p>
                  )}

                  <div className="pt-2 flex items-center justify-end gap-4">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="px-4 py-3 font-sans text-[11px] tracking-[0.2em] uppercase text-[#111111]/65 hover:text-[#111111] transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-[#111111] hover:bg-[#8A6D3B] text-[#FFFFFF] px-7 py-3 font-sans text-[11px] tracking-[0.24em] uppercase transition-colors duration-200 cursor-pointer whitespace-nowrap"
                    >
                      Send Inquiry
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
