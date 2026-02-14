"use client";

import { DefloContactSection } from "@/app/components/deflo-contact-section";
import { DefloNavbar } from "@/app/components/deflo-navbar";

/** Team profile and studio story view for the `/our-team` route. */
export default function DefloOurTeamPage() {
  return (
    <div className="bg-white text-[#2c2c2c]">
      <DefloNavbar
        activeDropdownLabel="The Studio"
        activeDropdownLinkHref="/our-team"
      />

      <main>
        <section className="relative flex min-h-[calc(100dvh-80px)] items-center justify-center overflow-hidden">
          <img
            src="https://defloandco.com/wp-content/uploads/2025/07/toy-factory-loft-interior-design_01.jpeg"
            alt="DeFlo & Co Team"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="relative z-10 px-5 text-center text-white">
            <h1 className="font-display text-5xl font-normal tracking-[0.06em] md:text-6xl">
              OUR TEAM
            </h1>
            <p className="mt-5 text-lg text-white/90 md:text-xl">
              Meet the visionaries behind DeFlo &amp; Co
            </p>
          </div>
        </section>

        <section className="grid min-h-screen grid-cols-1 md:grid-cols-2">
          <div
            className="group relative min-h-[440px] overflow-hidden"
          >
            <div
              className="h-full w-full bg-cover bg-center transition duration-700 group-hover:scale-105"
              style={{
                backgroundImage:
                  "url('https://defloandco.com/wp-content/uploads/2025/07/sarah.jpg')",
              }}
            />
            <div className="pointer-events-none absolute inset-0 bg-black/10 transition duration-500 group-hover:bg-black/0" />
          </div>
          <div className="relative flex items-center bg-white px-6 py-16 md:px-14 lg:px-16">
            <div className="relative mx-auto max-w-[680px] border-l border-[#d9ccc5] pl-8">
              <span className="font-display absolute -left-2 -top-8 text-6xl text-[#d7c5bc]">
                &ldquo;
              </span>
              <h2 className="font-display text-5xl font-normal text-[#2c2c2c]">
                SARAH DEFLORIO
              </h2>
              <h3 className="mt-2 font-display text-xl tracking-[2px] text-[#8a5648]">
                CREATIVE DIRECTOR
              </h3>
              <p className="mt-10 text-lg leading-8 text-[#666666]">
                Sarah&apos;s journey in design began with her studies in architecture, where she
                developed a deep appreciation for spatial relationships and the profound impact of
                thoughtful design on human experience. Her travels through Europe exposed her to
                centuries of craftsmanship and timeless design principles that continue to
                influence her work today.
                <br />
                <br />
                As Creative Director, Sarah brings a unique blend of architectural precision and
                artistic vision to every project. Her philosophy centers on creating spaces that
                not only reflect current aesthetics but also possess the timeless quality to evolve
                gracefully with her clients&apos; lives. She believes that true luxury lies in the
                details - from the perfect proportion of a room to the careful selection of each
                material and finish.
                <br />
                <br />
                Sarah&apos;s approach is deeply collaborative, working closely with clients to
                understand their stories, dreams, and aspirations. This personal connection allows
                her to translate abstract concepts into tangible, beautiful spaces that feel both
                sophisticated and intimately personal.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[linear-gradient(180deg,#8a5648_0%,#835043_100%)] px-6 py-20 text-center md:px-14 lg:px-16">
          <div className="mx-auto max-w-[800px]">
            <span className="font-display text-5xl leading-none text-white/40">&ldquo;</span>
            <h3 className="font-display mt-3 text-3xl font-normal text-white md:text-[2.2rem]">
              &quot;Design is not just about creating beautiful spaces; it&apos;s about crafting
              environments that enhance the way we live, work, and connect with one another.&quot;
            </h3>
            <p className="mt-8 text-lg leading-7 text-white/90">
              Sarah&apos;s design philosophy is rooted in the belief that every space should tell a
              story. Her meticulous attention to detail and commitment to quality ensures that each
              project becomes a lasting legacy for her clients.
            </p>
            <p className="mt-6 font-nav text-[0.72rem] uppercase tracking-[0.26em] text-white/70">
              Sarah Deflorio
            </p>
          </div>
        </section>

        <section className="grid min-h-screen grid-cols-1 md:grid-cols-2">
          <div className="relative flex items-center bg-[#f4f1ed] px-6 py-16 md:order-1 md:px-14 lg:px-16">
            <div className="relative mx-auto max-w-[680px] border-l border-[#cfbeb4] pl-8">
              <span className="font-display absolute -left-2 -top-8 text-6xl text-[#ccb9af]">
                &ldquo;
              </span>
              <h2 className="font-display text-5xl font-normal text-[#2c2c2c]">JEFF DEFLORIO</h2>
              <h3 className="mt-2 font-display text-xl tracking-[2px] text-[#8a5648]">
                DESIGN PARTNER
              </h3>
              <p className="mt-10 text-lg leading-8 text-[#666666]">
                Jeff&apos;s extensive background in construction and project management brings a
                unique perspective to the design process. Having worked on projects across the
                globe, from intimate residential spaces to large-scale commercial developments, he
                understands the intricate balance between creative vision and practical execution.
                <br />
                <br />
                His travels and diverse cultural experiences have shaped his understanding of how
                different societies approach space, light, and functionality. This global
                perspective allows him to bring innovative solutions and fresh ideas to every
                project, always with an eye toward sustainability and long-term value.
                <br />
                <br />
                As Design Partner, Jeff ensures that every creative concept can be successfully
                realized, managing complex timelines, coordinating with skilled craftsmen, and
                maintaining the highest standards of quality throughout the construction process.
                His technical expertise combined with his artistic sensibilities makes him an
                invaluable part of the DeFlo &amp; Co team.
              </p>
            </div>
          </div>
          <div
            className="group relative min-h-[440px] overflow-hidden md:order-2"
          >
            <div
              className="h-full w-full bg-cover bg-center transition duration-700 group-hover:scale-105"
              style={{
                backgroundImage:
                  "url('https://defloandco.com/wp-content/uploads/2025/07/jeff.jpg')",
              }}
            />
            <div className="pointer-events-none absolute inset-0 bg-black/10 transition duration-500 group-hover:bg-black/0" />
          </div>
        </section>

        <section className="bg-[linear-gradient(180deg,#98704c_0%,#906746_100%)] px-6 py-20 text-center md:px-14 lg:px-16">
          <div className="mx-auto max-w-[800px]">
            <span className="font-display text-5xl leading-none text-white/40">&ldquo;</span>
            <h3 className="font-display mt-3 text-3xl font-normal text-white md:text-[2.2rem]">
              &quot;Great design happens when creative vision meets flawless execution. Every project
              is an opportunity to push boundaries while honoring timeless principles.&quot;
            </h3>
            <p className="mt-8 text-lg leading-7 text-white/90">
              Jeff&apos;s global experience and technical expertise ensure that every DeFlo &amp; Co
              project is executed with precision, innovation, and an unwavering commitment to
              excellence.
            </p>
            <p className="mt-6 font-nav text-[0.72rem] uppercase tracking-[0.26em] text-white/70">
              Jeff Deflorio
            </p>
          </div>
        </section>

        <section className="bg-[radial-gradient(circle_at_top,#f9f5f1_0%,#ffffff_45%)] px-6 py-24 text-center md:px-14 lg:px-16">
          <div className="mx-auto max-w-[1000px]">
            <h2 className="font-display text-4xl tracking-[0.04em] text-[#2c2c2c] md:text-5xl">
              TOGETHER, WE CREATE MAGIC
            </h2>
            <p className="mt-10 text-xl leading-9 text-[#666666]">
              Sarah and Jeff&apos;s partnership represents the perfect fusion of creative vision and
              technical mastery. Together, they have built DeFlo &amp; Co into a studio known for
              creating interiors that are not just beautiful, but deeply meaningful and expertly
              crafted.
            </p>
          </div>
        </section>

        <DefloContactSection />
      </main>
    </div>
  );
}
