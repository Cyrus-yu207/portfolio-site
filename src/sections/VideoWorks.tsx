import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, Film } from 'lucide-react';

interface VideoItem {
  id: number;
  title: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
  duration: string;
}

// 示例数据 - 后期可替换
const videoData: VideoItem[] = [
  {
    id: 1,
    title: '城市光影',
    description: '探索都市夜晚的霓虹魅力，捕捉城市脉搏中的光影交织。这段作品展现了现代都市的繁华与孤独并存的独特气质。',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=400&h=533&fit=crop',
    duration: '03:24',
  },
  {
    id: 2,
    title: '自然之境',
    description: '深入原始森林，记录大自然的呼吸与律动。每一帧都是对生命力量的致敬，展现自然界最本真的美。',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=533&fit=crop',
    duration: '04:12',
  },
  {
    id: 3,
    title: '时光碎片',
    description: '用镜头凝固时间，在流动的画面中寻找永恒的瞬间。这是一次关于记忆与遗忘的视觉实验。',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=400&h=533&fit=crop',
    duration: '02:58',
  },
  {
    id: 4,
    title: '街头故事',
    description: '漫步城市街头，记录平凡人的不凡故事。每个擦肩而过的身影，都藏着一段值得被讲述的人生。',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&h=533&fit=crop',
    duration: '03:45',
  },
  {
    id: 5,
    title: '抽象情绪',
    description: '色彩与形态的对话，情绪与理性的碰撞。这是一部探索人类内心世界的实验性视觉作品。',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?w=400&h=533&fit=crop',
    duration: '02:30',
  },
];

export default function VideoWorks() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeVideo = videoData[activeIndex];

  const handleSelect = (index: number) => {
    setActiveIndex(index);
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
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
          <Film className="w-6 h-6 text-red-primary" />
          <h2 className="text-2xl sm:text-3xl font-bold text-text-primary">视频作品</h2>
        </motion.div>
      </div>

      {/* Main Video Area */}
      <div className="flex-1 flex flex-col lg:flex-row gap-6 px-4 sm:px-8 lg:px-16 pb-4 min-h-0">
        {/* Video Player */}
        <motion.div
          key={activeVideo.id}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="flex-1 relative rounded-2xl overflow-hidden bg-dark-card border border-red-primary/10"
        >
          <video
            ref={videoRef}
            src={activeVideo.videoUrl}
            className="w-full h-full object-contain"
            controls
            playsInline
            poster={activeVideo.thumbnail}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />
          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-16 h-16 rounded-full bg-red-primary/80 flex items-center justify-center">
                <Play className="w-7 h-7 text-white ml-1" />
              </div>
            </div>
          )}
        </motion.div>

        {/* Info Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeVideo.id}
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
                  {String(videoData.length).padStart(2, '0')}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-text-primary mb-3">
                {activeVideo.title}
              </h3>
              <p className="text-text-secondary leading-relaxed mb-6">
                {activeVideo.description}
              </p>
              <div className="flex items-center gap-2 text-sm text-text-secondary">
                <span className="px-3 py-1 rounded-full bg-red-primary/10 text-red-primary">
                  {activeVideo.duration}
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
          {videoData.map((video, index) => (
            <button
              key={video.id}
              onClick={() => handleSelect(index)}
              className={`flex-shrink-0 relative rounded-xl overflow-hidden thumbnail-hover ${
                index === activeIndex ? 'thumbnail-active' : ''
              }`}
              style={{ width: 'clamp(100px, 15vw, 140px)', aspectRatio: '3/4' }}
            >
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 transition-opacity duration-300 ${
                index === activeIndex ? 'bg-red-primary/20' : 'bg-black/40'
              }`} />
              <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white text-xs font-medium truncate">{video.title}</p>
              </div>
              {index === activeIndex && (
                <motion.div
                  layoutId="activeVideoIndicator"
                  className="absolute inset-0 border-2 border-red-primary rounded-xl"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
