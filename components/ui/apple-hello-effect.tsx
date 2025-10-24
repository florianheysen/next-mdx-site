"use client";

import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

import { cn } from "@/lib/utils";

const initialProps = {
  pathLength: 0,
  opacity: 0,
} as const;

const animateProps = {
  pathLength: 1,
  opacity: 1,
} as const;

type Props = React.ComponentProps<typeof motion.div> & {
  speed?: number;
  onAnimationComplete?: () => void;
};

function AppleHelloEffect({
  className,
  speed = 1,
  onAnimationComplete,
  ...props
}: Props) {
  const [currentLanguage, setCurrentLanguage] = useState<'english' | 'vietnamese' | 'french'>('english');
  const calc = (x: number) => x * speed;

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const scheduleNextSwitch = () => {
      // English: 5s, Vietnamese: 10s, French: 7s
      const delays = {
        english: 5000,
        vietnamese: 10000,
        french: 7000
      };
      
      timeoutId = setTimeout(() => {
        setCurrentLanguage(prev => {
          if (prev === 'english') return 'french';
          if (prev === 'french') return 'vietnamese';
          return 'english';
        });
        scheduleNextSwitch(); // Schedule the next switch
      }, delays[currentLanguage]);
    };

    scheduleNextSwitch();

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [currentLanguage]);

  return (
    <div className={cn("h-20 relative", className)}>
      <AnimatePresence mode="wait">
        {currentLanguage === 'english' && (
          <motion.svg
            key="english"
            className="absolute inset-0 h-20"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 638 200"
            fill="none"
            stroke="currentColor"
            strokeWidth="14.8883"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <title>hello</title>

            {/* h1 */}
            <motion.path
              d="M8.69214 166.553C36.2393 151.239 61.3409 131.548 89.8191 98.0295C109.203 75.1488 119.625 49.0228 120.122 31.0026C120.37 17.6036 113.836 7.43883 101.759 7.43883C88.3598 7.43883 79.9231 17.6036 74.7122 40.9363C69.005 66.5793 64.7866 96.0036 54.1166 190.356"
              style={{ strokeLinecap: "round" }}
              initial={initialProps}
              animate={animateProps}
              transition={{
                duration: calc(0.8),
                ease: "easeInOut",
                opacity: { duration: 0.4 },
              }}
            />

            {/* h2, ello */}
            <motion.path
              d="M55.1624 181.135C60.6251 133.114 81.4118 98.0479 107.963 98.0479C123.844 98.0479 133.937 110.703 131.071 128.817C129.457 139.487 127.587 150.405 125.408 163.06C122.869 178.941 130.128 191.348 152.122 191.348C184.197 191.348 219.189 173.523 237.097 145.915C243.198 136.509 245.68 128.073 245.928 119.884C246.176 104.996 237.739 93.8296 222.851 93.8296C203.992 93.8296 189.6 115.17 189.6 142.465C189.6 171.745 205.481 192.341 239.208 192.341C285.066 192.341 335.86 137.292 359.199 75.8585C365.788 58.513 368.26 42.4065 368.26 31.1512C368.26 17.8057 364.042 7.55823 352.131 7.55823C340.469 7.55823 332.777 16.6141 325.829 30.9129C317.688 47.4967 311.667 71.4162 309.203 98.4549C303 166.301 316.896 191.348 349.936 191.348C390 191.348 434.542 135.534 457.286 75.6686C463.803 58.513 466.275 42.4065 466.275 31.1512C466.275 17.8057 462.057 7.55823 450.146 7.55823C438.484 7.55823 430.792 16.6141 423.844 30.9129C415.703 47.4967 409.682 71.4162 407.218 98.4549C401.015 166.301 414.911 191.348 444.416 191.348C473.874 191.348 489.877 165.67 499.471 138.402C508.955 111.447 520.618 94.8221 544.935 94.8221C565.035 94.8221 580.916 109.71 580.916 137.75C580.916 168.768 560.792 192.093 535.362 192.341C512.984 192.589 498.285 174.475 499.774 147.179C501.511 116.907 519.873 94.8221 543.943 94.8221C557.839 94.8221 569.51 100.999 578.682 107.725C603.549 125.866 622.709 114.656 630.047 96.7186"
              style={{ strokeLinecap: "round" }}
              initial={initialProps}
              animate={animateProps}
              transition={{
                duration: calc(2.8),
                ease: "easeInOut",
                delay: calc(0.7),
                opacity: { duration: 0.7, delay: calc(0.7) },
              }}
              onAnimationComplete={onAnimationComplete}
            />
          </motion.svg>
        )}

        {currentLanguage === 'vietnamese' && (
          <motion.svg
            key="vietnamese"
            className="absolute inset-0 h-20"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1009 200"
            fill="none"
            stroke="currentColor"
            strokeWidth="14.8883"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <title>xin chào</title>

            {/* x1 */}
            <motion.path
              d="M102.233 96.2277C75.6823 127.245 45.1612 158.759 11.4143 190.521"
              style={{ strokeLinecap: "round" }}
              initial={initialProps}
              animate={animateProps}
              transition={{
                duration: calc(0.3),
                ease: "easeInOut",
                opacity: { duration: 0.15 },
              }}
            />

            {/* x2 */}
            <motion.path
              d="M7.69214 116.575C9.67725 105.16 16.8733 95.7311 28.5358 95.7311C40.4465 95.7311 46.8981 105.408 53.3497 124.019C56.7409 133.283 60.1322 142.547 63.5234 151.81C73.689 179.58 81.1988 191.513 100.855 191.513C128.722 191.513 154.043 159.148 161.595 118.502C162.929 111.321 164.774 103.736 166.043 96.2273"
              style={{ strokeLinecap: "round" }}
              initial={initialProps}
              animate={animateProps}
              transition={{
                duration: calc(0.7),
                ease: "easeInOut",
                delay: calc(0.4),
                opacity: { duration: 0.35, delay: calc(0.4) },
              }}
            />

            {/* i */}
            <motion.path
              d="M166.043 96.2273C163.191 113.101 160.565 126.997 158.92 139.404C157.989 147.592 157.544 154.54 157.596 161.488C157.729 179.354 164.764 191.513 182.695 191.513C209.39 191.513 236.181 159.123 243.73 118.5C245.064 111.321 247.012 103.759 248.139 96.2273"
              style={{ strokeLinecap: "round" }}
              initial={initialProps}
              animate={animateProps}
              transition={{
                duration: calc(0.5),
                ease: "easeOut",
                delay: calc(1),
                opacity: { duration: 0.25, delay: calc(1) },
              }}
            />

            {/* n1 */}
            <motion.path
              d="M248.139 96.2278C243.424 127.741 239.454 158.759 234.491 190.272"
              style={{ strokeLinecap: "round" }}
              initial={initialProps}
              animate={animateProps}
              transition={{
                duration: calc(0.3),
                ease: "easeOut",
                delay: calc(1.5),
                opacity: { duration: 0.15, delay: calc(1.5) },
              }}
            />

            {/* n2 */}
            <motion.path
              d="M237.873 167.951C244.704 121.32 265.508 94.2422 290.322 94.2422C307.692 94.2422 316.625 106.153 315.136 123.026C313.896 135.681 309.677 150.322 308.685 162.729C307.444 179.85 316.499 191.513 330.769 191.513C348.722 191.513 359.309 179.314 364.143 165.965"
              style={{ strokeLinecap: "round" }}
              initial={initialProps}
              animate={animateProps}
              transition={{
                duration: calc(0.9),
                ease: "easeOut",
                delay: calc(1.8),
                opacity: { duration: 0.45, delay: calc(1.8) },
              }}
            />

            {/* c, h1 */}
            <motion.path
              d="M535.91 109.876C531.265 100.446 520.943 93.4984 505.459 93.4984C476.516 93.4984 462.044 117.816 462.044 143.374C462.044 171.503 482.265 192.506 511.307 192.506C559.762 192.506 592.902 136.708 621.581 97.8807C640.764 71.9101 649.874 49.2359 650.372 31.1674C650.62 17.7684 644.168 7.60362 632.01 7.60362C618.61 7.60362 610.173 17.7684 604.963 41.1011C599.255 66.7441 595.037 96.1684 584.367 190.521"
              style={{ strokeLinecap: "round" }}
              initial={initialProps}
              animate={animateProps}
              transition={{
                duration: calc(1.1),
                ease: "easeInOut",
                delay: calc(2.6),
                opacity: { duration: 0.55, delay: calc(2.6) },
              }}
            />

            {/* h2 */}
            <motion.path
              d="M585.413 181.299C590.677 135.025 611.663 98.2125 638.213 98.2125C654.094 98.2125 664.187 110.868 661.321 128.982C659.708 139.652 656.794 152.059 655.128 164.217C653.102 179.602 658.89 191.513 676.813 191.513C702.178 191.513 717.375 164.077 725.613 135.196"
              style={{ strokeLinecap: "round" }}
              initial={initialProps}
              animate={animateProps}
              transition={{
                duration: calc(1),
                ease: "easeInOut",
                delay: calc(3.6),
                opacity: { duration: 0.5, delay: calc(3.6) },
              }}
            />

            {/* a1 */}
            <motion.path
              d="M803.871 112.995C799.007 101.8 788.666 94.2423 772.207 94.2423C744.912 94.2423 724.398 121.538 723.052 150.818C721.878 177.617 734.244 192.681 751.857 192.505C776.858 192.255 795.234 167.699 803.437 115.742C804.449 109.332 805.498 102.638 806.51 96.2274"
              style={{ strokeLinecap: "round" }}
              initial={initialProps}
              animate={animateProps}
              transition={{
                duration: calc(0.8),
                ease: "easeOut",
                delay: calc(4.6),
                opacity: { duration: 0.4, delay: calc(4.6) },
              }}
            />

            {/* a2, o */}
            <motion.path
              d="M806.51 96.2274C805.486 102.73 804.461 109.232 803.436 115.735C798.955 144.175 796.887 155.395 797.109 162.729C797.628 179.85 803.785 191.513 820.064 191.513C842.563 191.513 860.966 164.721 870.266 138.289C879.653 111.612 891.315 94.9867 915.633 94.9867C935.732 94.9867 951.613 109.875 951.613 137.915C951.613 168.932 931.489 192.257 906.059 192.505C883.681 192.753 868.983 174.639 870.471 147.344C872.208 117.071 890.571 94.9867 914.64 94.9867C928.536 94.9867 940.207 101.164 949.38 107.89C974.247 126.031 993.407 114.82 1000.74 96.8832"
              style={{ strokeLinecap: "round" }}
              initial={initialProps}
              animate={animateProps}
              transition={{
                duration: calc(1.5),
                ease: "easeOut",
                delay: calc(5.4),
                opacity: { duration: 0.75, delay: calc(5.4) },
              }}
            />

            {/* sign */}
            <motion.path
              className="stroke-white"
              d="M763.027 19.3039C768.734 34.6886 780.397 48.3362 792.059 55.5322"
              style={{ strokeLinecap: "round" }}
              initial={initialProps}
              animate={animateProps}
              transition={{
                duration: calc(0.8),
                ease: "easeInOut",
                delay: calc(7),
                opacity: { duration: 0.4, delay: calc(7) },
              }}
              onAnimationComplete={onAnimationComplete}
            />
          </motion.svg>
        )}

        {currentLanguage === 'french' && (
          <motion.svg
            key="french"
            className="absolute inset-0 h-20"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 947 279"
            fill="none"
            stroke="currentColor"
            strokeWidth="14.8883"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <title>bonjour</title>

            {/* b */}
            <motion.path
              d="M7.44629 174.928C48.1215 160.761 75.7964 132.173 104.497 72.0161C111.892 56.5174 114.494 42.2587 115.246 31.3271C115.996 17.4145 110.288 7.44429 99.1221 7.44429C87.9559 7.44429 80.5117 15.4691 72.3231 32.4914C62.6457 52.9182 56.9385 77.2359 53.9608 101.553C46.2685 169.4 62.3976 194.447 89.4447 194.447C111.777 194.447 125.921 174.348 127.658 147.797C128.651 125.464 119.221 108.094 102.348 99.9058"
              style={{ strokeLinecap: "round" }}
              initial={initialProps}
              animate={animateProps}
              transition={{
                duration: calc(0.8),
                ease: "easeInOut",
                opacity: { duration: 0.4 },
              }}
            />

            {/* o */}
            <motion.path
              d="M117.128 111.605C142.066 142.551 182.677 120.365 201.527 106.334C209.784 100.187 217.068 97.9203 225.921 97.9203C245.524 97.9203 260.909 112.809 260.909 140.848C260.909 171.866 241.306 195.191 216.492 195.439C194.656 195.687 180.264 177.573 181.752 150.278C183.489 120.005 201.355 97.9203 224.929 97.9203C238.328 97.9203 247.757 102.635 258.676 110.824C289.338 133.756 320.184 122.662 327.658 99.161"
              style={{ strokeLinecap: "round" }}
              initial={initialProps}
              animate={animateProps}
              transition={{
                duration: calc(0.7),
                ease: "easeInOut",
                delay: calc(0.8),
                opacity: { duration: 0.35, delay: calc(0.8) },
              }}
            />

            {/* n1 */}
            <motion.path
              d="M327.658 99.1614C322.943 130.675 318.973 161.692 314.01 193.206"
              style={{ strokeLinecap: "round" }}
              initial={initialProps}
              animate={animateProps}
              transition={{
                duration: calc(0.3),
                ease: "easeOut",
                delay: calc(1.5),
                opacity: { duration: 0.15, delay: calc(1.5) },
              }}
            />

            {/* n2 */}
            <motion.path
              d="M317.393 170.885C324.223 124.254 345.028 97.1763 369.842 97.1763C387.211 97.1763 396.144 109.087 394.656 125.96C393.415 138.616 389.196 153.256 388.204 165.663C386.963 182.784 394.904 194.447 412.149 194.447C438.048 194.447 463.886 161.805 471.391 121.416C472.722 114.255 474.659 106.457 475.549 98.9133"
              style={{ strokeLinecap: "round" }}
              initial={initialProps}
              animate={animateProps}
              transition={{
                duration: calc(0.8),
                ease: "easeOut",
                delay: calc(1.8),
                opacity: { duration: 0.4, delay: calc(1.8) },
              }}
            />

            {/* j */}
            <motion.path
              d="M475.549 98.9131C470.917 138.202 466.285 177.49 461.653 216.779C457.059 255.751 445.524 271.37 428.154 271.37C416.492 271.37 408.055 263.943 408.055 252.015C408.055 236.077 420.15 224.636 447.06 216.327C493.472 201.996 527.367 174.612 538.504 142.962C548.502 114.546 560.164 97.9205 584.482 97.9205C604.581 97.9205 620.462 112.809 620.462 140.849C620.462 171.866 600.338 195.191 574.908 195.439C552.53 195.687 537.832 177.573 539.321 150.278C541.058 120.005 559.42 97.9205 583.489 97.9205C597.385 97.9205 607.063 102.635 618.229 110.824C652.243 135.637 680.499 123.875 690.535 99.3403"
              style={{ strokeLinecap: "round" }}
              initial={initialProps}
              animate={animateProps}
              transition={{
                duration: calc(0.9),
                ease: "easeInOut",
                delay: calc(2.6),
                opacity: { duration: 0.45, delay: calc(2.6) },
              }}
            />

            {/* o */}
            <motion.path
              d="M690.535 99.3404C686.248 117.469 683.374 132.164 681.847 143.082C680.578 151.022 679.784 156.481 679.474 163.181C679.064 180.799 688.947 193.454 708.055 193.454C735.847 193.454 749.656 168.726 758.029 128.171C760.031 118.471 762.213 109.215 763.979 99.4696"
              style={{ strokeLinecap: "round" }}
              initial={initialProps}
              animate={animateProps}
              transition={{
                duration: calc(0.6),
                ease: "easeOut",
                delay: calc(3.5),
                opacity: { duration: 0.3, delay: calc(3.5) },
              }}
            />

            {/* u */}
            <motion.path
              d="M763.979 99.4697C757.775 133.713 752.72 154.248 752.72 165.663C752.72 182.784 759.42 194.447 777.689 194.447C807.184 194.447 832.365 152.643 845.028 95.9356"
              style={{ strokeLinecap: "round" }}
              initial={initialProps}
              animate={animateProps}
              transition={{
                duration: calc(0.5),
                ease: "easeOut",
                delay: calc(4.1),
                opacity: { duration: 0.25, delay: calc(4.1) },
              }}
            />

            {/* r */}
            <motion.path
              d="M843.067 104.362C873.837 105.851 887.459 112.065 887.459 126.705C887.459 136.878 882.497 152.511 881.008 163.926C878.278 183.777 885.601 194.695 901.355 194.695C920.512 194.695 933.769 181.968 938.941 169.037"
              style={{ strokeLinecap: "round" }}
              initial={initialProps}
              animate={animateProps}
              transition={{
                duration: calc(0.5),
                ease: "easeInOut",
                delay: calc(4.6),
                opacity: { duration: 0.25, delay: calc(4.6) },
              }}
              onAnimationComplete={onAnimationComplete}
            />
          </motion.svg>
        )}
      </AnimatePresence>
    </div>
  );
}

export { AppleHelloEffect };
