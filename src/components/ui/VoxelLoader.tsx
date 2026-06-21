import React from 'react';
import { motion } from 'framer-motion';

interface VoxelLoaderProps {
  message?: string;
}

export const VoxelLoader = React.memo(({ message = 'LOADING...' }: VoxelLoaderProps) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] w-full" data-testid="voxel-loader">
      <div className="relative w-24 h-24 mb-8">
        <motion.div
          animate={{
            rotateY: [0, 90, 180, 270, 360],
            rotateX: [0, 0, 90, 90, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear"
          }}
          className="w-16 h-16 bg-primary absolute top-4 left-4 border-4 border-black"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Faux 3D faces */}
          <div className="absolute inset-[-4px] border-4 border-black bg-primary-dark translate-z-[-16px]"></div>
        </motion.div>
      </div>
      <motion.p 
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="font-pixel text-primary text-xl"
      >
        {message}
      </motion.p>
    </div>
  );
});
