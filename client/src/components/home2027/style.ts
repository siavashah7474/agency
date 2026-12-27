// Shared looks of the 2027 pages (homepage, clinics).
export const h2 = "text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-[#0b1b34] [overflow-wrap:break-word] md:text-[3rem] md:leading-[1.1]";
export const lightFocus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";
export const darkFocus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071a38]";
/** White button on a dark section, dark button on a light one, and the turquoise-underlined text link. */
export const onDark = `h-auto min-h-12 whitespace-normal rounded-full bg-white px-6 py-2 text-base font-semibold text-[#0c2d5a] hover:bg-[#dcebff] ${darkFocus}`;
export const onLight = `h-auto min-h-12 whitespace-normal rounded-full bg-[#0c2d5a] px-6 py-2 text-base font-semibold text-white hover:bg-[#123f7e] ${lightFocus}`;
export const textLink = `inline-flex min-h-11 items-center rounded font-semibold text-[#0c2d5a] underline decoration-[#35c9e2] decoration-2 underline-offset-[6px] hover:decoration-[#0c2d5a] ${lightFocus}`;
