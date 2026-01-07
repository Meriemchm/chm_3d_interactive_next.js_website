import { motion } from "framer-motion";

export const AboutContact = () => {
  return (
    <motion.p
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
        delay: 0.4,
      }}
      className="
            absolute
            bottom-8
            right-6
            underline
            text-lg
          "
    >
      contact@aistudio.com
    </motion.p>
  );
};
