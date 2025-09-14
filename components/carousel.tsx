// import React from "react";

// export function Carousel(
//   { lightMode }: { lightMode?: boolean },
//   setLightMode?: (lightMode: boolean) => void
// ) {
//   return (
//     <div className="flex">
//       <div className="carousel-container p-4">
//         <div className="carousel-div p-3 rounded-xl justify-between flex flex-col">
//           <p className="text-white text-sm">NEW IMAGE MODEL</p>
//           <h1
//             className="text-white text-3xl "
//             style={{
//               color: "white",
//               paddingTop: "80px",
//               borderRadius: "4px",
//               alignItems: "center",
//               justifyContent: "center",
//               display: "flex",
//               fontSize: "60px",
//               fontWeight: "bold",
//             }}>
//             WAN 2.2
//           </h1>
//           <div className="flex justify-between items-center ">
//             <div
//               className="text-white"
//               style={{
//                 paddingTop: "90px",
//                 width: "50%",
//               }}>
//               <h3 className="text-2xl font-bold">WAN 2.2 Image generation</h3>
//               <p className="pb-5">
//                 Lorem ipsum dolor sit amet consectetur adipisicing elit.
//                 Tempora, doloribus.
//               </p>
//             </div>
//             <div className="pt-6" style={{ paddingTop: "120px" }}>
//               <button className="bg-white rounded-3xl p-2 font-bold text-sm hover:bg-gray-200 hover:cursor-pointer">
//                 Try WAN 2.2
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="carousel-container p-4">
//         <div className="carousel-div p-3 rounded-xl justify-between flex flex-col">
//           <p className="text-white text-sm">NEW IMAGE MODEL</p>
//           <h1
//             className="text-white text-3xl "
//             style={{
//               color: "white",
//               paddingTop: "80px",
//               borderRadius: "4px",
//               alignItems: "center",
//               justifyContent: "center",
//               display: "flex",
//               fontSize: "60px",
//               fontWeight: "bold",
//             }}>
//             WAN 2.2
//           </h1>
//           <div className="flex justify-between items-center ">
//             <div
//               className="text-white"
//               style={{
//                 paddingTop: "90px",
//                 width: "50%",
//               }}>
//               <h3 className="text-2xl font-bold">WAN 2.2 Image generation</h3>
//               <p className="pb-5">
//                 Lorem ipsum dolor sit amet consectetur adipisicing elit.
//                 Tempora, doloribus.
//               </p>
//             </div>
//             <div className="pt-6" style={{ paddingTop: "120px" }}>
//               <button className="bg-white rounded-3xl p-2 font-bold text-sm hover:bg-gray-200 hover:cursor-pointer">
//                 Try WAN 2.2
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";
import React, { useEffect, useRef, useState } from "react";

/**
 * Usage:
 * <Carousel lightMode={lightMode} setLightMode={setLightMode} />
 *
 * If you prefer plain JS, remove the TypeScript types.
 */
export function Carousel({
  lightMode,
  setLightMode,
}: {
  lightMode?: boolean;
  setLightMode?: (lightMode: boolean) => void;
}) {
  const slides = [
    {
      id: 1,
      bg: "https://cdn.pixabay.com/photo/2022/08/28/01/33/quantum-7415566_1280.jpg",
      label: "NEW IMAGE MODEL",
      title: "WAN 2.2",
      subtitle: "WAN 2.2 Image generation",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora, doloribus.",
      btn: "Try WAN 2.2",
    },
    {
      id: 2,
      bg: "https://cdn.pixabay.com/photo/2022/08/28/01/33/quantum-7415566_1280.jpg",
      label: "NEW IMAGE MODEL",
      title: "WAN 2.2",
      subtitle: "WAN 2.2 Image generation",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora, doloribus.",
      btn: "Try WAN 2.2",
    },
    {
      id: 3,
      bg: "https://cdn.pixabay.com/photo/2022/08/28/01/33/quantum-7415566_1280.jpg",
      label: "NEW IMAGE MODEL",
      title: "WAN 2.2",
      subtitle: "WAN 2.2 Image generation",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora, doloribus.",
      btn: "Try WAN 2.2",
    },
  ];

  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [current, setCurrent] = useState(0);
  const count = slides.length;

  //   // Auto-advance with a safe functional update so closure doesn't stale
  //   useEffect(() => {
  //     const el = scrollerRef.current;
  //     if (!el) return;
  //     const id = setInterval(() => {
  //       setCurrent((prev) => {
  //         const next = (prev + 1) % count;
  //         const child = el.children[next] as HTMLElement | undefined;
  //         if (child)
  //           child.scrollIntoView({ behavior: "smooth", inline: "start" });
  //         return next;
  //       });
  //     }, 5000);
  //     return () => clearInterval(id);
  //   }, [count]);

  const goTo = (index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const child = el.children[index] as HTMLElement | undefined;
    if (child) child.scrollIntoView({ behavior: "smooth", inline: "start" });
    setCurrent(index);
  };

  const goNext = () => goTo((current + 1) % count);
  const goPrev = () => goTo((current - 1 + count) % count);

  return (
    <div className={`relative ${lightMode ? "" : "bg-black"} `}>
      {/* outer flex just like your original structure */}
      <div className="flex">
        {/* horizontal scroll area */}
        <div
          ref={scrollerRef}
          className="flex gap-4 p-4 snap-x snap-mandatory overflow-x-auto scroll-smooth hide-scrollbar"
          aria-roledescription="carousel">
          {slides.map((s, idx) => (
            <div
              key={s.id}
              className="carousel-container snap-start flex-shrink-0"
              style={{ width: 700 }} /* same fixed width approach you used */
            >
              {/* background on div (no <img>) */}
              <div
                className="carousel-div p-3 rounded-xl justify-between flex flex-col w-[700px] h-[400px] bg-center bg-cover"
                style={{
                  backgroundImage: `url(${s.bg})`,
                }}
                aria-hidden={idx !== current}>
                {/* top label */}
                <p className={`text-sm ${"text-white"}`}>{s.label}</p>

                {/* big centered title matching your inline styling */}
                <h1
                  className="text-3xl"
                  style={{
                    color: "white",
                    paddingTop: 80,
                    borderRadius: 4,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 60,
                    fontWeight: 700,
                  }}>
                  {s.title}
                </h1>

                {/* bottom row: left text, right button */}
                <div className="flex justify-between items-center">
                  <div
                    className={"text-white"}
                    style={{
                      paddingTop: 90,
                      width: "50%",
                    }}>
                    <h3 className="text-2xl font-bold">{s.subtitle}</h3>
                    <p className="pb-5">{s.desc}</p>
                  </div>

                  <div className="pt-6" style={{ paddingTop: 120 }}>
                    <button
                      className={`rounded-3xl p-2 font-bold text-sm hover:cursor-pointer ${"bg-white text-black hover:bg-gray-200"}`}>
                      {s.btn}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* prev / next controls (simple) */}
      <button
        onClick={goPrev}
        className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/90 text-black rounded-full px-3 py-2 shadow z-20 hover:bg-white"
        aria-label="Previous slide">
        ‹
      </button>
      <button
        onClick={goNext}
        className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/90 text-black rounded-full px-3 py-2 shadow z-20 hover:bg-white"
        aria-label="Next slide">
        ›
      </button>

      {/* indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-2 w-8 rounded-full transition-all ${
              i === current
                ? lightMode
                  ? "bg-black"
                  : "bg-white"
                : "bg-white/40"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
