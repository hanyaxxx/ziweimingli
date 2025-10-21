import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTheme } from "@/hooks/useTheme";

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  
  // 动画变体
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 },
    },
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 z-0">
        <div className={`absolute top-0 left-0 w-full h-full bg-gradient-to-br ${theme === 'dark' ? 'from-purple-900/30 to-blue-900/30' : 'from-red-100 to-amber-50'}`}></div>
        <motion.div 
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-gradient-to-r from-amber-500/20 to-red-500/20 blur-3xl"
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.7, 0.5]
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity,
            repeatType: "reverse" 
          }}
        />
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5]
          }}
          transition={{ 
            duration: 10, 
            repeat: Infinity,
            repeatType: "reverse" 
          }}
        />
      </div>

      {/* 主题切换按钮 */}
      <button 
        onClick={toggleTheme}
        className={`fixed top-5 right-5 z-50 p-3 rounded-full ${theme === 'dark' ? 'bg-gray-800 text-yellow-300' : 'bg-white text-gray-800'} shadow-lg`}
      >
        {theme === 'dark' ? <i className="fa-solid fa-sun"></i> : <i className="fa-solid fa-moon"></i>}
      </button>

      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* 页头 */}
        <motion.header 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className={`text-5xl md:text-6xl font-bold mb-4 ${theme === 'dark' ? 'text-amber-300' : 'text-red-800'}`}>
            紫微命理
          </h1>
          <p className={`text-xl md:text-2xl max-w-2xl mx-auto ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            探索紫微斗数与八字命理的奥秘，揭示您的命运轨迹
          </p>
        </motion.header>

        {/* 主内容区 */}
        <motion.main 
          className="max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* 简介卡片 */}
          <motion.div 
            variants={itemVariants}
            className={`mb-12 p-8 rounded-2xl shadow-xl backdrop-blur-sm ${theme === 'dark' ? 'bg-gray-800/70 border border-gray-700' : 'bg-white/80 border border-gray-200'}`}
          >
            <h2 className={`text-2xl font-bold mb-4 flex items-center ${theme === 'dark' ? 'text-blue-300' : 'text-blue-700'}`}>
              <i className="fa-solid fa-circle-info mr-2"></i>什么是紫微斗数与八字？
            </h2>
            <div className={`space-y-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              <p>
                紫微斗数是中国传统命理学的重要分支，通过星曜排布来推算人的命运轨迹与性格特点。
              </p>
              <p>
                八字命理则是以人出生时的年月日时为基础，通过天干地支的组合来分析人的命运走势。
              </p>
            </div>
          </motion.div>

          {/* 服务卡片 */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className={`p-8 rounded-2xl shadow-lg backdrop-blur-sm cursor-pointer ${theme === 'dark' ? 'bg-gray-800/70 hover:bg-gray-700/70 border border-gray-700' : 'bg-white/80 hover:bg-gray-50/80 border border-gray-200'} transition-all`}
            >
              <h3 className={`text-2xl font-bold mb-4 ${theme === 'dark' ? 'text-purple-300' : 'text-purple-700'}`}>紫微斗数</h3>
              <p className={`mb-6 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                分析您的命盘格局，解读星曜组合，揭示您的性格特点与人生运势。
              </p>
              <div className="flex justify-end">
                <Link to="/fortune-form?type=ziwei" className={`inline-flex items-center ${theme === 'dark' ? 'text-purple-300 hover:text-purple-200' : 'text-purple-700 hover:text-purple-800'}`}>
                  开始测算 <i className="fa-solid fa-arrow-right ml-2"></i>
                </Link>
              </div>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className={`p-8 rounded-2xl shadow-lg backdrop-blur-sm cursor-pointer ${theme === 'dark' ? 'bg-gray-800/70 hover:bg-gray-700/70 border border-gray-700' : 'bg-white/80 hover:bg-gray-50/80 border border-gray-200'} transition-all`}
            >
              <h3 className={`text-2xl font-bold mb-4 ${theme === 'dark' ? 'text-amber-300' : 'text-amber-700'}`}>八字命理</h3>
              <p className={`mb-6 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                根据您的出生时间，解析天干地支的相互作用，预测您的命运走势与发展方向。
              </p>
              <div className="flex justify-end">
                <Link to="/fortune-form?type=bazi" className={`inline-flex items-center ${theme === 'dark' ? 'text-amber-300 hover:text-amber-200' : 'text-amber-700 hover:text-amber-800'}`}>
                  开始测算 <i className="fa-solid fa-arrow-right ml-2"></i>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* 特色说明 */}
          <motion.div 
            variants={itemVariants}
            className={`text-center p-8 rounded-2xl shadow-md backdrop-blur-sm ${theme === 'dark' ? 'bg-gray-800/70 border border-gray-700' : 'bg-white/80 border border-gray-200'}`}
          >
            <h2 className={`text-2xl font-bold mb-6 ${theme === 'dark' ? 'text-green-300' : 'text-green-700'}`}>为什么选择我们的命理服务？</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-4">
                <div className={`w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center ${theme === 'dark' ? 'bg-green-900/50 text-green-300' : 'bg-green-100 text-green-700'}`}>
                  <i className="fa-solid fa-book-open text-xl"></i>
                </div>
                <h3 className={`font-semibold mb-2 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>专业解读</h3>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  基于传统命理理论，提供专业准确的解读
                </p>
              </div>
              <div className="p-4">
                <div className={`w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center ${theme === 'dark' ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-700'}`}>
                  <i className="fa-solid fa-user-shield text-xl"></i>
                </div>
                <h3 className={`font-semibold mb-2 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>隐私保护</h3>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  您的个人信息将得到严格保密，不会外泄
                </p>
              </div>
              <div className="p-4">
                <div className={`w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center ${theme === 'dark' ? 'bg-purple-900/50 text-purple-300' : 'bg-purple-100 text-purple-700'}`}>
                  <i className="fa-solid fa-lightbulb text-xl"></i>
                </div>
                <h3 className={`font-semibold mb-2 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>人生指导</h3>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  提供实用的人生建议，帮助您把握机遇
                </p>
              </div>
            </div>
          </motion.div>
        </motion.main>

        {/* 页脚 */}
        <motion.footer 
          className={`mt-20 text-center py-6 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <p className="text-sm">紫微命理 © 2025 | 仅供娱乐参考，非专业指导</p>
        </motion.footer>
      </div>
    </div>
  );
}