import { useLayoutEffect, useState } from "react";
import type { Swiper as SwiperClass } from "swiper/types";
import { useSwiper } from "swiper/react";
import getTotalSliderWidth from "../lib/swiper-utils";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";
import useMediaQuery from "./../lib/media";

// external arrows reference: https://github.com/nolimits4web/swiper/issues/3855#issuecomment-1188290035

const SwiperNavigation = () => {
  const isSm = useMediaQuery("(max-width: 640px)");
  const swiper = useSwiper();
  const [slideProgress, setSlideProgress] = useState<number>(0);
  const [totalSlidesWidth, setTotalSlidesWidth] = useState(0);
  const [firstSlideWidth, setfirstSlideWidth] = useState(1);
  const gap = 30;

  // custom next/prev funcs to keep incoming slides aligned to the right
  const swiperNext = () => {
    const index = swiper.activeIndex;
    const progress = swiper.progress;
    const totalEffectiveSlidesWidth = totalSlidesWidth - firstSlideWidth;
    if (swiper.slides[index + 1]) {
      const nextSlideWidth = swiper.slides[index + 1].clientWidth;
      const nextProgress = (nextSlideWidth + gap) / totalEffectiveSlidesWidth;
      const targetProgress = progress + nextProgress;
      // fixes small rounding error
      if (index === swiper.slides.length - 2) {
        swiper.setProgress(1, 500);
      } else {
        swiper.setProgress(targetProgress, 500);
      }
    }
  };

  const swiperPrev = () => {
    const index = swiper.activeIndex;
    const progress = swiper.progress;
    const totalEffectiveSlidesWidth = totalSlidesWidth - firstSlideWidth;
    const prevSlideWidth = swiper.slides[index].clientWidth;
    const prevProgress = (prevSlideWidth + gap) / totalEffectiveSlidesWidth;
    const targetProgress = progress - prevProgress;
    if (index === 1) {
      // fixes small rounding error
      swiper.setProgress(0, 500);
    } else {
      swiper.setProgress(targetProgress, 500);
    }
  };

  // Slide widths are measured on init and again on every resize: the gallery
  // can initialise before its DOM is attached/laid out (all widths 0), and
  // Swiper emits "resize" once the real size is known.
  // A layout effect runs before Swiper's own (parent) layout effect calls
  // init, so the "init" event isn't missed.
  useLayoutEffect(() => {
    const measure = (swiper: SwiperClass) => {
      setTotalSlidesWidth(getTotalSliderWidth(swiper, gap));
      if (swiper.slides[0]) {
        setfirstSlideWidth(swiper.slides[0].clientWidth);
      }
    };
    const onSlideChange = (swiper: SwiperClass) => {
      setSlideProgress(swiper.progress);
    };
    if (swiper.initialized) measure(swiper);
    swiper.on("init", measure);
    swiper.on("resize", measure);
    swiper.on("slideChange", onSlideChange);
    return () => {
      swiper.off("init", measure);
      swiper.off("resize", measure);
      swiper.off("slideChange", onSlideChange);
    };
  }, [swiper]);

  return (
    <div
      className={`flex flex-row justify-end ${
        isSm ? "mt-3 mb-0" : "mt-0 mb-2"
      }`}
    >
      <div className="flex flex-row space-x-3">
        <button
          className={`${slideProgress === 0 ? "text-gray-300" : "text-white"}`}
          onClick={swiperPrev}
          disabled={slideProgress === 0}
        >
          <ArrowLeftIcon size={32} weight="bold" />
        </button>
        <button
          className={`${slideProgress === 1 ? "text-gray-300" : "text-white"}`}
          onClick={swiperNext}
          disabled={slideProgress === 1}
        >
          <ArrowRightIcon size={32} weight="bold" />
        </button>
      </div>
    </div>
  );
};

export default SwiperNavigation;
