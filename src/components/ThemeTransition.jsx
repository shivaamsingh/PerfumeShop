import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ThemeTransition = ({ trigger }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (trigger !== null) {
      setShow(true);
      const timeout = setTimeout(() => setShow(false), 700);
      return () => clearTimeout(timeout);
    }
  }, [trigger]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[99999] pointer-events-none"
          initial={{ scale: 0, opacity: 0.7 }}
          animate={{ scale: 3, opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.4,0,0.2,1] }}
          style={{
            background: trigger ? 'radial-gradient(circle, #18181b 60%, #393E46 100%)' : 'radial-gradient(circle, #fffbe6 60%, #f8fafc 100%)',
            borderRadius: '50%',
            left: '50%',
            top: '50%',
            width: '200vw',
            height: '200vw',
            transform: 'translate(-50%, -50%)',
          }}
        />
      )}
    </AnimatePresence>
  );
};

export default ThemeTransition;
