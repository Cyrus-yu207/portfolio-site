import { motion } from 'framer-motion';
import { User, Award, Briefcase, Heart, Sparkles } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function About() {
  return (
    <section className="min-h-screen w-full bg-gradient-dark-red flex items-center justify-center px-4 sm:px-8 lg:px-16 py-24">
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="max-w-4xl w-full"
      >
        {/* Profile Header */}
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-red-primary to-red-muted flex items-center justify-center">
            <User className="w-16 h-16 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-4 tracking-tight">
            创作者名称
          </h1>
          <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
            视觉艺术家 / 视频制作人 / 摄影师
          </p>
        </motion.div>

        {/* Bio */}
        <motion.div
          variants={fadeInUp}
          className="bg-dark-card/60 backdrop-blur-sm border border-red-primary/10 rounded-2xl p-8 sm:p-10 mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-5 h-5 text-red-primary" />
            <h2 className="text-xl font-semibold text-text-primary">关于我</h2>
          </div>
          <p className="text-text-secondary leading-relaxed text-base sm:text-lg">
            这里是个人介绍文字，您可以在这里填写您的职业背景、创作理念、擅长领域等信息。
            内容支持多行展示，后期可自由修改。整体风格保持简约高级，黑红渐变背景营造视觉张力。
          </p>
        </motion.div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <motion.div
            variants={fadeInUp}
            className="bg-dark-card/60 backdrop-blur-sm border border-red-primary/10 rounded-2xl p-6 text-center"
          >
            <Briefcase className="w-6 h-6 text-red-primary mx-auto mb-3" />
            <h3 className="text-text-primary font-semibold mb-1">从业经验</h3>
            <p className="text-text-secondary text-sm">5年以上</p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="bg-dark-card/60 backdrop-blur-sm border border-red-primary/10 rounded-2xl p-6 text-center"
          >
            <Award className="w-6 h-6 text-red-primary mx-auto mb-3" />
            <h3 className="text-text-primary font-semibold mb-1">作品数量</h3>
            <p className="text-text-secondary text-sm">100+ 项目</p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="bg-dark-card/60 backdrop-blur-sm border border-red-primary/10 rounded-2xl p-6 text-center"
          >
            <Heart className="w-6 h-6 text-red-primary mx-auto mb-3" />
            <h3 className="text-text-primary font-semibold mb-1">专注领域</h3>
            <p className="text-text-secondary text-sm">视觉创意</p>
          </motion.div>
        </div>

        {/* Contact */}
        <motion.div
          variants={fadeInUp}
          className="mt-8 text-center"
        >
          <p className="text-text-secondary text-sm">
            联系方式：your.email@example.com
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
