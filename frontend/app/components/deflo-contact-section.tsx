"use client";

/** Upper social/footer links rendered in the contact section. */
const socialTop = ["Pinterest", "Facebook", "Instagram", "Houzz"];
/** Secondary social/footer links rendered in the contact section. */
const socialBottom = ["Careers", "Press", "Newsletter", "Chronicles"];

/**
 * Shared contact section used across all Deflo views.
 * Currently configured for staging mode with disabled form submission.
 */
export function DefloContactSection() {
  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-[1350px] bg-[#844b40] px-5 pb-20 pt-16 text-white md:px-8 lg:px-12"
    >
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <form className="space-y-6 p-0 md:p-0">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-white/70">
                First Name
              </span>
              <input
                type="text"
                className="h-11 border-b border-white/70 bg-transparent text-sm text-white outline-none focus:border-white/90"
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-white/70">
                Last Name
              </span>
              <input
                type="text"
                className="h-11 border-b border-white/70 bg-transparent text-sm text-white outline-none focus:border-white/90"
              />
            </label>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-white/70">
                Email Address
              </span>
              <input
                type="email"
                className="h-11 border-b border-white/70 bg-transparent text-sm text-white outline-none focus:border-white/90"
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-white/70">
                How Did You Hear About Us?
              </span>
              <input
                type="text"
                className="h-11 border-b border-white/70 bg-transparent text-sm text-white outline-none focus:border-white/90"
              />
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <span className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-white/70">
              Message
            </span>
            <textarea className="min-h-24 resize-y border-b border-white/70 bg-transparent text-sm text-white outline-none focus:border-white/90" />
          </label>

          <button
            type="submit"
            disabled
            className="font-nav inline-flex h-11 w-full items-center justify-center bg-white px-7 text-[0.68rem] uppercase tracking-[0.26em] text-[#82594b] opacity-70 transition hover:bg-white/90 cursor-not-allowed"
          >
            Submit
          </button>
          <p className="font-nav text-[0.62rem] uppercase tracking-[0.2em] text-white/70">
            Staging preview: contact form submissions are disabled.
          </p>
        </form>

        <div className="flex flex-col justify-between gap-8">
          <h2 className="font-display whitespace-pre-line text-6xl uppercase leading-[1.05] tracking-[0.14em] text-black md:text-7xl lg:text-8xl">
            {"Lets\nCreate\nTogether"}
          </h2>
          <div className="space-y-3 border-t border-white/20 pt-10">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {socialTop.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-black hover:opacity-70"
                >
                  {item}
                </a>
              ))}
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {socialBottom.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-black hover:opacity-70"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
