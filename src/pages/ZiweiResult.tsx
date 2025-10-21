import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useTheme } from "@/hooks/useTheme";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';

// Mock数据 - 紫微斗数命盘分析
const generateZiweiData = (name: string) => {
  // 性格特质数据
  const personalityData = [
    { subject: '领导力', A: Math.floor(Math.random() * 40) + 60 },
    { subject: '智慧', A: Math.floor(Math.random() * 40) + 60 },
    { subject: '人际关系', A: Math.floor(Math.random() * 40) + 60 },
    { subject: '情感', A: Math.floor(Math.random() * 40) + 60 },
    { subject: '财富', A: Math.floor(Math.random() * 40) + 60 },
    { subject: '健康', A: Math.floor(Math.random() * 40) + 60 },
  ];
  
  // 主星列表
  const mainStars = [
    "紫微", "天机", "太阳", "武曲", "天同", "廉贞", 
    "天府", "太阴", "贪狼", "巨门", "天相", "天梁", 
    "七杀", "破军"
  ];
  
  // 随机选择4个主星
  const selectedStars = [];
  while (selectedStars.length < 4) {
    const randomIndex = Math.floor(Math.random() * mainStars.length);
    if (!selectedStars.includes(mainStars[randomIndex])) {
      selectedStars.push(mainStars[randomIndex]);
    }
  }
  
  // 生成四化星
  const 四化 = {
    化禄: mainStars[Math.floor(Math.random() * mainStars.length)],
    化权: mainStars[Math.floor(Math.random() * mainStars.length)],
    化科: mainStars[Math.floor(Math.random() * mainStars.length)],
    化忌: mainStars[Math.floor(Math.random() * mainStars.length)]
  };
  
  // 生成运势分析
  const luckAnalysis = [
    {
      period: "幼年",
      summary: "您的幼年时期较为顺遂，家庭环境良好，得到长辈的关爱与照顾，这为您的性格形成奠定了良好的基础。",
      rating: Math.floor(Math.random() * 3) + 3 // 3-5星
    },
    {
      period: "青年",
      summary: "青年时期是您人生的重要转折点，您可能会面临一些挑战与机遇，这将塑造您的人生方向与价值观。",
      rating: Math.floor(Math.random() * 3) + 3
    },
    {
      period: "中年",
      summary: "中年时期您的事业与家庭将进入稳定发展阶段，通过前期的积累，您将迎来收获的季节。",
      rating: Math.floor(Math.random() * 3) + 3
    },
    {
      period: "晚年",
      summary: "晚年时期您的生活将趋于平静，子女孝顺，家庭和睦，您可以享受天伦之乐，安度晚年。",
      rating: Math.floor(Math.random() * 3) + 3
    }
  ];
  
  return {
    name,
    personalityData,
    selectedStars,
    四化,
    luckAnalysis
  };
};

const ZiweiResult = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [resultData, setResultData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 获取表单数据
    const fortuneData = JSON.parse(sessionStorage.getItem("fortuneData") || "{}");
    
    if (!fortuneData.name) {
      // 如果没有数据，重定向回首页
      navigate("/");
      return;
    }
    
    // 模拟数据加载延迟
    setTimeout(() => {
      setResultData(generateZiweiData(fortuneData.name));
      setLoading(false);
    }, 1500);
  }, [navigate]);

  // 动画变体
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 }
    },
  };

  // 加载状态
  if (loading || !resultData) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${theme === 'dark' ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
        <div className="text-center">
          <div className="inline-block w-16 h-16 border-4 border-t-blue-500 border-r-blue-400 border-b-blue-300 border-l-transparent rounded-full animate-spin mb-4"></div>
          <h2 className={`text-xl font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>正在为您解析紫微命盘...</h2>
          <p className={`mt-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>这可能需要几秒钟时间，请稍候</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen py-12 px-4 relative ${theme === 'dark' ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      {/* 返回按钮 */}
      <button 
        onClick={() => navigate(-1)} 
        className={`absolute top-5 left-5 p-2 rounded-full ${theme === 'dark' ? 'bg-gray-800 text-gray-200' : 'bg-white text-gray-800'} shadow-md`}
      >
        <i className="fa-solid fa-arrow-left"></i>
      </button>
      
      <div className="max-w-4xl mx-auto">
        {/* 页面标题 */}
        <motion.div 
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className={`text-3xl font-bold ${theme === 'dark' ? 'text-amber-300' : 'text-red-800'}`}>
            紫微斗数命盘分析
          </h1>
          <p className={`mt-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            {resultData.name} 先生/女士的命盘解析
          </p>
        </motion.div>
        
        {/* 命盘概览 */}
        <motion.div 
          className={`mb-10 p-6 rounded-2xl shadow-lg backdrop-blur-sm ${theme === 'dark' ? 'bg-gray-800/90 border border-gray-700' : 'bg-white/90 border border-gray-200'}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <h2 className={`text-xl font-semibold mb-4 flex items-center ${theme === 'dark' ? 'text-blue-300' : 'text-blue-700'}`}>
            <i className="fa-solid fa-chart-pie mr-2"></i>命盘概览
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {resultData.selectedStars.map((star: string, index: number) => (
              <div 
                key={index}
                className={`p-4 rounded-xl text-center ${theme === 'dark' 
                  ? 'bg-gray-700/50 hover:bg-gray-700 border border-gray-600' 
                  : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'} transition-all`}
              >
                <div className={`text-lg font-bold ${theme === 'dark' ? 'text-amber-300' : 'text-red-600'}`}>
                  {star}
                </div>
                <div className={`text-xs mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  主星
                </div>
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(resultData.四化).map(([name, star], index) => (
              <div 
                key={index}
                className={`p-4 rounded-xl text-center ${
                  name === '化忌' 
                    ? theme === 'dark' ? 'bg-red-900/20 border border-red-800/30' : 'bg-red-50 border border-red-100'
                    : theme === 'dark' ? 'bg-gray-700/50 border border-gray-600' : 'bg-gray-50 border border-gray-200'
                } transition-all`}
              >
                <div className={`text-sm font-medium ${
                  name === '化忌' 
                    ? 'text-red-500' 
                    : theme === 'dark' ? 'text-gray-200' : 'text-gray-700'
                }`}>
                  {name}
                </div>
                <div className={`text-xs mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  {star}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
        
        {/* 命理分析内容 */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* 性格特质雷达图 */}
          <motion.div 
            variants={itemVariants}
            className={`p-6 rounded-2xl shadow-lg backdrop-blur-sm ${theme === 'dark' ? 'bg-gray-800/90 border border-gray-700' : 'bg-white/90 border border-gray-200'}`}
          >
            <h2 className={`text-xl font-semibold mb-4 flex items-center ${theme === 'dark' ? 'text-green-300' : 'text-green-700'}`}>
              <i className="fa-solid fa-user mr-2"></i>性格特质分析
            </h2>
            
            <div className="h-72 md:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart outerRadius="80%" data={resultData.personalityData}>
                  <PolarGrid stroke={theme === 'dark' ? '#4b5563' : '#e5e7eb'} />
                  <PolarAngleAxis 
                    dataKey="subject" 
                    tick={{ fill: theme === 'dark' ? '#d1d5db' : '#374151' }} 
                  />
                  <PolarRadiusAxis 
                    angle={30} 
                    domain={[0, 100]} 
                    tick={{ fill: theme === 'dark' ? '#9ca3af' : '#6b7280' }} 
                  />
                  <Radar
                    name="个人特质"
                    dataKey="A"
                    stroke="#f59e0b"
                    fill="#f59e0b"
                    fillOpacity={0.5}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            
            <div className={`mt-4 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              <p>
                根据您的命盘分析，您的性格具有独特的优势与特点。在人际关系方面表现突出，
                善于与人沟通合作；同时在智慧与领导力方面也有着不错的表现，适合担任管理或决策角色。
              </p>
            </div>
          </motion.div>
          
          {/* 人生运势分析 */}
          <motion.div 
            variants={itemVariants}
            className={`p-6 rounded-2xl shadow-lg backdrop-blur-sm ${theme === 'dark' ? 'bg-gray-800/90 border border-gray-700' : 'bg-white/90 border border-gray-200'}`}
          >
            <h2 className={`text-xl font-semibold mb-4 flex items-center ${theme === 'dark' ? 'text-purple-300' : 'text-purple-700'}`}>
              <i className="fa-solid fa-road mr-2"></i>人生运势分析
            </h2>
            
            <div className="space-y-6">
              {resultData.luckAnalysis.map((period: any, index: number) => (
                <div 
                  key={index}
                  className={`p-4 rounded-xl border ${theme === 'dark' ? 'border-gray-700 bg-gray-750/50' : 'border-gray-200 bg-gray-50'}`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <h3 className={`font-medium ${theme === 'dark' ? 'text-amber-200' : 'text-amber-700'}`}>
                      {period.period}时期
                    </h3>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <i 
                          key={i} 
                          className={`fa-solid fa-star text-sm ${
                            i < period.rating 
                              ? 'text-yellow-400' 
                              : theme === 'dark' ? 'text-gray-700' : 'text-gray-300'
                          }`}
                        ></i>
                      ))}
                    </div>
                  </div>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                    {period.summary}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
          
          {/* 总结与建议 */}
          <motion.div 
            variants={itemVariants}
            className={`p-6 rounded-2xl shadow-lg backdrop-blur-sm ${theme === 'dark' ? 'bg-gradient-to-br from-amber-900/30 to-red-900/30 border border-amber-800/30' : 'bg-gradient-to-br from-amber-50 to-red-50 border border-amber-100'}`}
          >
            <h2 className={`text-xl font-semibold mb-4 flex items-center ${theme === 'dark' ? 'text-amber-300' : 'text-amber-700'}`}>
              <i className="fa-solid fa-lightbulb mr-2"></i>总结与建议
            </h2>
            
            <div className={`space-y-3 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>
              <p>
                综合您的紫微斗数命盘分析，您是一个具有领导才能与智慧的人，在人际关系方面有着独特的优势。
              </p>
              <p>
                在未来的发展中，建议您充分发挥自己的特长，把握有利的时机，积极拓展人脉资源，
                这将对您的事业发展与人生规划产生积极的影响。
              </p>
              <p>
                同时，也建议您关注自身的健康状况，保持良好的生活习惯与心态，这将有助于您更好地应对各种挑战与机遇。
              </p>
            </div>
            
            <div className={`mt-4 text-sm italic ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
              注：命盘分析仅供参考，命运掌握在自己手中，积极的人生态度与努力奋斗才是成功的关键。
            </div>
          </motion.div>
          
          {/* 操作按钮 */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => navigate("/fortune-form?type=bazi")}
              className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all flex items-center justify-center ${
                theme === 'dark' 
                  ? 'bg-gray-800 hover:bg-gray-700 text-gray-200' 
                  : 'bg-white hover:bg-gray-50 text-gray-800 shadow'
              }`}
            >
              <i className="fa-solid fa-calculator mr-2"></i> 测算八字命理
            </button>
            
            <button
              onClick={() => navigate("/")}
              className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all flex items-center justify-center bg-gradient-to-r from-red-500 to-amber-500 text-white hover:from-red-600 hover:to-amber-600 focus:ring-2 focus:ring-red-500/50 shadow-lg hover:shadow-xl`}
            >
              <i className="fa-solid fa-home mr-2"></i> 返回首页
            </button>
          </motion.div>
        </motion.div>
        
        {/* 页脚提示 */}
        <motion.div 
          className={`mt-12 text-center text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          <p>紫微斗数是中国传统命理学的重要分支，本测算结果仅供娱乐参考</p>
          <p className="mt-1">命运掌握在自己手中，美好生活需要努力创造</p>
        </motion.div>
      </div>
    </div>
  );
};

export default ZiweiResult;