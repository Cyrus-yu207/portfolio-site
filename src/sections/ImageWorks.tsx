import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ImageIcon, Maximize2 } from 'lucide-react';

interface ImageItem {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  thumbnail: string;
  category: string;
}

// 示例数据 - 后期可替换
const imageData: ImageItem[] = [
  {
    id: 1,
    title: '城市剪影',
    description: '黄昏时分的天际线，建筑轮廓在落日余晖中勾勒出城市的骨骼。这是一组关于都市空间与人文情感交织的摄影作品。',
    imageUrl: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=1200&h=800&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=400&h=533&fit=crop',
    category: '建筑摄影',
  },
  {
    id: 2,
    title: '森林秘境',
    description: '晨雾弥漫的古树林，阳光透过枝叶洒下斑驳的光影。这幅作品试图捕捉自然界中最神秘而宁静的瞬间。',
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=800&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=533&fit=crop',
    category: '自然摄影',
  },
  {
    id: 3,
    title: '光影实验',
    description: '光与影的对话，明与暗的交响。这组抽象摄影探索了光线作为媒介在视觉表达中的无限可能性。',
    imageUrl: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&h=800&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=400&h=533&fit=crop',
    category: '实验摄影',
  },
  {
    id: 4,
    title: '山川湖海',
    description: '壮丽的自然风光，从高山之巅到深海之渊。每一张照片都是一次对地球之美的深情凝视。',
    imageUrl: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&h=800&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&h=533&fit=crop',
    category: '风光摄影',
  },
  {
    id: 5,
    title: '色彩情绪',
    description: '用色彩诉说情感，以构图传递思绪。这是一组关于视觉语言与心理感受之间微妙关联的探索。',
    imageUrl: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?w=1200&h=800&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?w=400&h=533&fit=crop',
    category: '艺术摄影',
  },
];

export default function ImageWorks() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const activeImage = imageData[activeIndex];

  const handleSelect = (index: number) => {
    setActiveIndex(index);
  };

  const scrollThumbnails = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="min-h-screen w-full bg-gradient-dark-red flex flex-col relative">
      {/* Header */}
      <div className="pt-28 pb-4 px-4 sm:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3"
        >
          <ImageIcon className="w-6 h-6 text-red-primary" />
          <h2 className="text-2xl sm:text-3xl font-bold text-text-primary">图片作品</h2>
        </motion.div>
      </div>

      {/* Main Image Area */}
      <div className="flex-1 flex flex-col lg:flex-row gap-6 px-4 sm:px-8 lg:px-16 pb-4 min-h-0">
        {/* Image Display */}
        <motion.div
          key={activeImage.id}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="flex-1 relative rounded-2xl overflow-hidden bg-dark-card border border-red-primary/10 group cursor-pointer"
          onClick={() => setIsFullscreen(true)}
        >
          <img
            src={activeImage.imageUrl}
            alt={activeImage.title}
            className="w-full h-full object-contain"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Maximize2 className="w-6 h-6 text-white" />
            </div>
          </div>
        </motion.div>

        {/* Info Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeImage.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="lg:w-80 flex-shrink-0 flex flex-col justify-center"
          >
            <div className="bg-dark-card/60 backdrop-blur-sm border border-red-primary/10 rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-red-primary text-sm font-medium">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <span className="text-text-secondary">/</span>
                <span className="text-text-secondary text-sm">
                  {String(imageData.length).padStart(2, '0')}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-text-primary mb-3">
                {activeImage.title}
              </h3>
              <p className="text-text-secondary leading-relaxed mb-6">
                {activeImage.description}
              </p>
              <div className="flex items-center gap-2 text-sm">
                <span className="px-3 py-1 rounded-full bg-red-primary/10 text-red-primary">
                  {activeImage.category}
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Thumbnails Strip */}
      <div className="relative px-4 sm:px-8 lg:px-16 pb-8">
        <div className="fade-gradient-bottom absolute inset-0 pointer-events-none" />
        
        {/* Scroll Buttons */}
        <button
          onClick={() => scrollThumbnails('left')}
          className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-dark-card/90 border border-red-primary/20 flex items-center justify-center text-text-primary hover:bg-red-primary hover:text-white transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => scrollThumbnails('right')}
          className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-dark-card/90 border border-red-primary/20 flex items-center justify-center text-text-primary hover:bg-red-primary hover:text-white transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Thumbnails */}
        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto pb-4 pt-2 px-12 scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {imageData.map((image, index) => (
            <button
              key={image.id}
              onClick={() => handleSelect(index)}
              className={`flex-shrink-0 relative rounded-xl overflow-hidden thumbnail-hover ${
                index === activeIndex ? 'thumbnail-active' : ''
              }`}
              style={{ width: 'clamp(100px, 15vw, 140px)', aspectRatio: '3/4' }}
            >
              <img
                src={image.thumbnail}
                alt={image.title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 transition-opacity duration-300 ${
                index === activeIndex ? 'bg-red-primary/20' : 'bg-black/40'
              }`} />
              <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white text-xs font-medium truncate">{image.title}</p>
              </div>
              {index === activeIndex && (
                <motion.div
                  layoutId="activeImageIndicator"
                  className="absolute inset-0 border-2 border-red-primary rounded-xl"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setIsFullscreen(false)}
          >
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={activeImage.imageUrl}
              alt={activeImage.title}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <button
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              onClick={() => setIsFullscreen(false)}
            >
              <span className="text-2xl leading-none">&times;</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
