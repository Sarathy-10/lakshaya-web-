import { motion, useScroll, useTransform } from "framer-motion";
import ButtonGradient from "./assets/svg/ButtonGradient.tsx";
import Lightfall from "./components/Lightfall";
import Navbar from "./components/Navbar.tsx";
import Countdown from "./components/countdown";

const App = () => {
  const { scrollY } = useScroll();

  // Parallax values
  const titleY = useTransform(scrollY, [0, 500], [0, -180]);
  const textY = useTransform(scrollY, [0, 500], [0, -100]);
  const buttonY = useTransform(scrollY, [0, 500], [0, -60]);

  const opacity = useTransform(scrollY, [0, 350], [1, 0]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-black">

      {/* Fire Background */}
      <div className="fixed inset-0 -z-10">
        <Lightfall
          colors={["#d7b444", "#ea1313", "#d60404"]}
          backgroundColor="#c01b1b"
          speed={0.5}
          streakCount={2}
          streakWidth={1}
          streakLength={1}
          glow={1}
          density={0.6}
          twinkle={1}
          zoom={3}
          backgroundGlow={0.5}
          opacity={1}
          mouseInteraction
          mouseStrength={0.5}
          mouseRadius={1}
        />
      </div>

     
    <Navbar />


      {/* Hero */}
      <section
  id="home"
  className="
    relative
    min-h-screen
    flex
    flex-col
    items-center
    justify-center
    text-center

    px-5
    sm:px-6
    md:px-8

    pt-24
    sm:pt-28
    md:pt-36
    lg:pt-40
"
>
        <motion.h1
          style={{
            y: titleY,
            opacity,
          }}
          className="
text-5xl
sm:text-6xl
md:text-7xl
lg:text-8xl
xl:text-[10rem]

leading-none
tracking-tight

font-black
bg-gradient-to-b
from-yellow-200
via-orange-400
to-red-600
bg-clip-text
text-transparent

drop-shadow-[0_0_30px_rgba(255,120,0,0.8)]
"
        >
          LAKSHAYA 5.0
        </motion.h1>

        <motion.p
          style={{
            y: textY,
            opacity,
          }}
         className="
mt-6

text-base
sm:text-lg
md:text-2xl

text-gray-200

max-w-xl
md:max-w-2xl
"
        >
          IIT Indore's Premier Sports Festival
        </motion.p>

        <motion.button
          style={{
            y: buttonY,
            opacity,
          }}
          whileHover={{
            scale: 1.08,
            boxShadow: "0px 0px 30px rgb(255,120,0)",
          }}
          whileTap={{ scale: 0.95 }}
          className="
mt-10

px-7
py-3

sm:px-9
sm:py-4

rounded-full

text-base
sm:text-lg

bg-gradient-to-r
from-yellow-400
via-orange-500
to-red-600

text-white
font-bold
"
        >
          Register Now
        </motion.button>
        <motion.div
  style={{
    y: buttonY,
    opacity,
  }}
>
  <div className="mt-10 w-full flex justify-center">
    <Countdown />
</div>
</motion.div>
      </section>

      <ButtonGradient />
    </div>
  );
};

export default App;