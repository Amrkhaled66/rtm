import { motion } from "framer-motion";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
/* -------------------------------------------------------------------------- */
/* DashCard Component                                                         */
/* -------------------------------------------------------------------------- */
interface DashCardProps {
  title: string;
  value: string | number;
  icon: any;
  gradient?: string;
  delay?: number;
  loading?: boolean;
}

function DashCard({
  title,
  value,
  icon: Icon,
  gradient = "from-blue-500 to-cyan-500",
  delay = 0,
  loading = false,
}: DashCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay }}
      whileHover={!loading ? { y: -8, scale: 1.02 } : undefined}
      className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300"
    >
      {/* Gradient overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
      />

      {/* Decorative blur circle */}
      <div
        className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${gradient} rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity duration-500`}
      />

      <div className="relative z-10 flex items-center justify-between">
        {/* Text */}
        <div className="space-y-2 w-full">
          <h4 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
            {loading ? <Skeleton width={"40%"} /> : title}
          </h4>

          {loading ? (
            <Skeleton height={36} width={"80%"} />
          ) : (
            <motion.p
              className="text-3xl font-bold text-gray-900"
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              transition={{
                duration: 0.5,
                delay: delay + 0.2,
                type: "spring",
              }}
            >
              {value}
            </motion.p>
          )}
        </div>

        {/* Icon */}
        {loading ? (
          <Skeleton circle height={55} width={55} />
        ) : (
          <div
            className={`ml-4 flex items-center justify-center p-4 rounded-2xl bg-gradient-to-br ${gradient} shadow-lg`}
          >
            <Icon size={28} className="text-white" strokeWidth={2.5} />
          </div>
        )}
      </div>

      {/* Bottom accent line */}
      {!loading && (
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 0.8, delay: delay + 0.3 }}
          className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${gradient}`}
        />
      )}
    </motion.div>
  );
}

export default DashCard;
