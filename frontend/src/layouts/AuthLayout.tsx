import React from "react";
import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";

interface AuthLayoutProps {
  children: React.ReactNode;
}

const leftPanelVariants = {
  hidden: { opacity: 0, x: -80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const rightPanelVariants = {
  hidden: { opacity: 0, x: 80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <div className="flex size-full items-center gap-x-4 rounded-xl text-white shadow-2xl lg:p-8">
        {/* LEFT IMAGE PANEL */}
        <motion.div
          className="relative hidden h-full w-[50%] items-center justify-center lg:flex"
          variants={leftPanelVariants as Variants}
          initial="hidden"
          animate="visible"
        >
          <div
            style={{
              backgroundImage: 'url("./auth.png")',
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            className="relative h-full w-full overflow-hidden rounded-xl shadow-lg"
          >
            {/* Top Bar */}
            <div className="absolute top-2 right-0 left-0 flex items-center justify-between px-4 text-white">
              <img src="./logo.svg" alt="Jb Blanket" className="h-10" />
            </div>

            {/* subtle overlay animation */}
            <motion.div
              className="absolute inset-0 bg-black/20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            />
          </div>
        </motion.div>

        {/* RIGHT FORM PANEL */}
        <motion.div
          className="bg-stroke  flex h-full w-full flex-col items-center justify-center space-y-3 rounded-xl px-5 py-3 lg:w-[50%] lg:px-8"
          variants={rightPanelVariants as Variants}
          initial="hidden"
          animate="visible"
        >
          <div className="border-b border-gray-400">
            <Link to="/">
              <img src="./logo.svg" alt="Jb Blanket" className="h-24" />
            </Link>
          </div>

          <div className="w-full">{children}</div>
        </motion.div>
      </div>
    </div>
  );
};

export default AuthLayout;
