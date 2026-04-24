import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

interface ToastProps {
  message: string | null;
}

export default function Toast({ message }: ToastProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (message) {
      setVisible(true);
      const timer = setTimeout(() => setVisible(false), 2000);
      return () => clearTimeout(timer);
    }
    setVisible(false);
  }, [message]);

  return (
    <div
      className="fixed bottom-6 right-6 z-[100] pointer-events-none"
      aria-live="polite"
      aria-atomic="true"
      data-ocid="toast"
    >
      <AnimatePresence>
        {visible && message && (
          <motion.output
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className="bg-foreground text-background text-sm font-semibold px-4 py-2.5 rounded-xl shadow-lifted block"
          >
            {message}
          </motion.output>
        )}
      </AnimatePresence>
    </div>
  );
}
