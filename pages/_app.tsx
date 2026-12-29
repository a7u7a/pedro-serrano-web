import '../styles/globals.css'
import type { AppProps } from 'next/app'
import { Public_Sans } from "next/font/google";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

import "../styles/swiper.css";

// Self-hosted at build time: visitors' browsers never contact Google.
// Only weight 400 (normal + italic), matching the Google Fonts URL this replaces.
const publicSans = Public_Sans({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      {/* Read by --font-sans in styles/globals.css */}
      <style jsx global>{`
        html {
          --font-public-sans: ${publicSans.style.fontFamily};
        }
      `}</style>
      <Component {...pageProps} />
    </>
  );
}

export default MyApp
