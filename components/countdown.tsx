import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const Countdown = () => {
  // Set your event date here
  const eventDate = new Date("2027-01-15T09:00:00").getTime();

  const calculateTime = () => {
    const now = new Date().getTime();
    const difference = eventDate - now;

    if (difference <= 0) {
      return null;
    }

    const months = Math.floor(difference / (1000 * 60 * 60 * 24 * 30));
    const days = Math.floor(
      (difference % (1000 * 60 * 60 * 24 * 30)) /
        (1000 * 60 * 60 * 24)
    );
    const hours = Math.floor(
      (difference % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );
    const minutes = Math.floor(
      (difference % (1000 * 60 * 60)) /
        (1000 * 60)
    );
    const seconds = Math.floor(
      (difference % (1000 * 60)) / 1000
    );

    return { months, days, hours, minutes, seconds };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!timeLeft) {
    return (
      <div className="mt-12 text-2xl font-bold text-yellow-300">
        🔥 Event Started!
      </div>
    );
  }

  let display = "";

  if (timeLeft.months > 0) {
    display = `${timeLeft.months} Month${timeLeft.months > 1 ? "s" : ""} : ${timeLeft.days} Day${timeLeft.days !== 1 ? "s" : ""}`;
  } else if (timeLeft.days > 0) {
    display = `${timeLeft.days} Day${timeLeft.days !== 1 ? "s" : ""} : ${timeLeft.hours} Hour${timeLeft.hours !== 1 ? "s" : ""}`;
  } else if (timeLeft.hours > 0) {
    display = `${timeLeft.hours} Hour${timeLeft.hours !== 1 ? "s" : ""} : ${timeLeft.minutes} Minute${timeLeft.minutes !== 1 ? "s" : ""}`;
  } else {
    display = `${timeLeft.minutes} Minute${timeLeft.minutes !== 1 ? "s" : ""} : ${timeLeft.seconds} Second${timeLeft.seconds !== 1 ? "s" : ""}`;
  }

  return (
  <motion.div
    initial={{ opacity: 0, scale: 0.7 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1 }}
    className="mt-14 text-center"
  >

    {/* Heading */}

    <motion.p
      animate={{
        opacity: [0.5, 1, 0.5],
      }}
      transition={{
        repeat: Infinity,
        duration: 2,
      }}
      className="
uppercase
tracking-[4px]
sm:tracking-[6px]
md:tracking-[8px]
text-yellow-300
font-bold
text-xs
sm:text-sm
md:text-base
text-center
"
    >
      🔥 EVENT STARTS IN 🔥
    </motion.p>

    {/* Timer */}

    <div
  className="
    flex
    flex-wrap
    justify-center
    items-center
    gap-3
    sm:gap-6
    mt-8
  "
>

      {/* First Card */}

      <motion.div
        animate={{
          y: [0, -8, 0],
          boxShadow: [
            "0 0 15px rgba(255,120,0,.4)",
            "0 0 40px rgba(255,120,0,.9)",
            "0 0 15px rgba(255,120,0,.4)"
          ]
        }}
        transition={{
          repeat: Infinity,
          duration: 2
        }}
        whileHover={{
          scale: 1.08,
          rotate: -2
        }}
        className="
w-28
h-28
sm:w-32
sm:h-32
md:w-36
md:h-36
rounded-3xl
bg-white/10
backdrop-blur-xl
border
border-orange-400/40
flex
flex-col
justify-center
items-center
"
      >

        <motion.h1
        key={`months-${timeLeft.months}`}
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          className="
text-4xl
sm:text-5xl
md:text-6xl
font-black
text-yellow-300
"
        >
          {timeLeft.months}
        </motion.h1>

        <p className="
uppercase
tracking-[3px]
sm:tracking-widest
text-gray-200
text-xs
sm:text-sm
">
          Months
        </p>

      </motion.div>

      {/* Fire */}

      <div
  className="
    text-3xl
    sm:text-4xl
    md:text-5xl
    flex
    items-center
    text-orange-400
    animate-pulse
  "
>
        🔥
      </div>

      {/* Second Card */}

      <motion.div
        animate={{
          y: [0, -8, 0],
          boxShadow: [
            "0 0 15px rgba(255,80,0,.4)",
            "0 0 40px rgba(255,80,0,.9)",
            "0 0 15px rgba(255,80,0,.4)"
          ]
        }}
        transition={{
          repeat: Infinity,
          duration: 2
        }}
        whileHover={{
          scale: 1.08,
          rotate: 2
        }}
        className="
w-28
h-28
sm:w-32
sm:h-32
md:w-36
md:h-36
rounded-3xl
bg-white/10
backdrop-blur-xl
border
border-orange-400/40
flex
flex-col
justify-center
items-center
"
      >

        <motion.h1
        key={`days-${timeLeft.days}`}
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          className="
text-4xl
sm:text-5xl
md:text-6xl
font-black
text-orange-400
"
        >
          {timeLeft.days}
        </motion.h1>

        <p className="
uppercase
tracking-[3px]
sm:tracking-widest
text-gray-200
text-xs
sm:text-sm
">
          Days
        </p>

      </motion.div>

    </div>

    <motion.p
      animate={{
        opacity: [0.5, 1, 0.5]
      }}
      transition={{
        repeat: Infinity,
        duration: 2
      }}
      className="
mt-6
text-gray-300
text-xs
sm:text-sm
md:text-base
tracking-[2px]
sm:tracking-[3px]
text-center
"
    >
      Every Second Ignites the Arena
    </motion.p>

  </motion.div>
);
};

export default Countdown;