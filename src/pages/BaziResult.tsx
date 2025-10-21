import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useTheme } from "@/hooks/useTheme";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// 天干地支
const TIANGAN = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
const DIZHI = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
const WUXING = ["木", "火", "土", "金", "水"];

// Mock数据 - 八字命理分析
const generateBaziData = (name: string) => {
  // 随机生成八字
  const generateBazi = () => {
    const yearTG = TIANGAN[Math.floor(Math.random() * TIANGAN.length)];
    const yearDZ = DIZHI[Math.floor(Math.random() * DIZHI.length)];
    const monthTG = TIANGAN[Math.floor(Math.random() * TIANGAN.length)];
    const monthDZ = DIZHI[Math.floor(Math.random() * DIZHI.length)];
    const dayTG = TIANGAN[Math.floor(Math.random() * TIANGAN.length)];
    const dayDZ = DIZHI[Math.floor(Math.random() * DIZHI.length)];
    const hourTG = TIANGAN[Math.floor(Math.random() * TIANGAN.length)];
    const hourDZ = DIZHI[Math.floor(Math.random() * DIZHI.length)];
    
    return {
      year: `${yearTG}${yearDZ}`,
      month: `${monthTG}${monthDZ}`,
      day: `${dayTG}${dayDZ}`,
      hour: `${hourTG}${hourDZ}`
    };
  };
  
  // 生成五行数据
  const generateWuxingData = () => {
    return WUXING.map(element => ({
      name: element,
      value: Math.floor(Math.random() * 40) + 30, // 30-70之间的随机值
    }));
  };
  
  // 生成十神数据
  const generateShishenData = () => {
    const shishenTypes = ["正官", "偏官", "正印", "偏印", "比肩", "劫财", "伤官", "食神", "正财", "偏财"];
    return shishenTypes.slice(0, 6).map(type => ({
      name: type,
      description: `在您的八字中，${type}星${Math.random() > 0.5 ? '较为旺盛' : '相对较弱'}，${Math.random() > 0.5 ? '对您的事业发展有积极影响' : '需要注意相关方面的平衡'}`
    }));
  };
  
  // 生成大运分析
  const generateD大运 = () => {
    const periods = [];
    const baseAge = 5 + Math.floor(Math.random() * 5); // 5-9岁开始起运
    
    for (let i = 0; i < 6; i++) {
      const startAge = baseAge + i * 10;
      const endAge = startAge + 9;
      periods.push({
        period: `${startAge}-${endAge}岁`,
        summary: `此阶段您的运势${Math.random() > 0.5 ? '较为顺利' : '略有起伏'}，${Math.random() > 0.5 ? '适合积极进取' : '宜守不宜进'}，
        ${Math.random() > 0.5 ? '事业上将有不错的发展机会' : '需要注意人际关系的维护'}，${Math.random() > 0.5 ? '财运颇佳' : '财运平稳'}。`,
        rating: Math.floor(Math.random() * 3) + 3 // 3-5星
      });
    }
    
    return periods;
  };
  
  return {
    name,
    bazi: generateBazi(),
    wuxingData: generateWuxingData(),
    shishenData: generateShishenData(),
   大运: generateD大运()
  };
};

const BaziResult = () => {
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
      setResultData(generateBaziData(fortuneData.name));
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
          <h2 className={`text-xl font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>正在为您解析八字命理...</h2>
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
            八字命理分析
          </h1>
          <p className={`mt-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            {resultData.name} 先生/女士的八字解析
          </p>
        </motion.div>
        
        {/* 八字排盘 */}
        <motion.div 
          className={`mb-10 p-6 rounded-2xl shadow-lg backdrop-blur-sm ${theme === 'dark' ? 'bg-gray-800/90 border border-gray-700' : 'bg-white/90 border border-gray-200'}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <h2 className={`text-xl font-semibold mb-6 flex items-center ${theme === 'dark' ? 'text-blue-300' : 'text-blue-700'}`}>
            <i className="fa-solid fa-calculator mr-2"></i>八字排盘
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 justify-items-center">
            <div className={`p-5 rounded-xl text-center w-full max-w-[100px] ${theme === 'dark' ? 'bg-blue-900/30 border border-blue-800/50' : 'bg-blue-50 border border-blue-100'}`}>
              <div className={`text-xs mb-1 ${theme === 'dark' ? 'text-blue-300' : 'text-blue-600'}`}>年柱</div>
              <div className={`text-2xl font-bold ${theme === 'dark' ? 'text-amber-200' : 'text-amber-700'}`}>{resultData.bazi.year}</div>
            </div>
            <div className={`p-5 rounded-xl text-center w-full max-w-[100px] ${theme === 'dark' ? 'bg-green-900/30 border border-green-800/50' : 'bg-green-50 border border-green-100'}`}>
              <div className={`text-xs mb-1 ${theme === 'dark' ? 'text-green-300' : 'text-green-600'}`}>月柱</div>
              <div className={`text-2xl font-bold ${theme === 'dark' ? 'text-amber-200' : 'text-amber-700'}`}>{resultData.bazi.month}</div>
            </div>
            <div className={`p-5 rounded-xl text-center w-full max-w-[100px] ${theme === 'dark' ? 'bg-amber-900/30 border border-amber-800/50' : 'bg-amber-50 border border-amber-100'}`}>
              <div className={`text-xs mb-1 ${theme === 'dark' ? 'text-amber-300' : 'text-amber-600'}`}>日柱</div>
              <div className={`text-2xl font-bold ${theme === 'dark' ? 'text-amber-200' : 'text-amber-700'}`}>{resultData.bazi.day}</div>
            </div>
            <div className={`p-5 rounded-xl text-center w-full max-w-[100px] ${theme === 'dark' ? 'text-purple-900/30 border border-purple-800/50' : 'bg-purple-50 border border-purple-100'}`}>
              <div className={`text-xs mb-1 ${theme === 'dark' ? 'text-purple-300' : 'text-purple-600'}`}>时柱</div>
              <div className={`text-2xl font-bold ${theme === 'dark' ? 'text-amber-200' : 'text-amber-700'}`}>{resultData.bazi.hour}</div>
            </div>
          </div>
        </motion.div>
        
        {/* 命理分析内容 */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* 五行分析图表 */}
          <motion.div 
            variants={itemVariants}
            className={`p-6 rounded-2xl shadow-lg backdrop-blur-sm ${theme === 'dark' ? 'bg-gray-800/90 border border-gray-700' : 'bg-white/90 border border-gray-200'}`}
          >
            <h2 className={`text-xl font-semibold mb-4 flex items-center ${theme === 'dark' ? 'text-green-300' : 'text-green-700'}`}>
              <i className="fa-solid fa-chart-bar mr-2"></i>五行分析
            </h2>
            
            <div className="h-64 md:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={resultData.wuxingData}
                  margin={{ top: 10, right: 30, left: 0, bottom: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#374151' : '#e5e7eb'} />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fill: theme === 'dark' ? '#d1d5db' : '#374151' }} 
                  />
                  <YAxis 
                    domain={[0, 100]} 
                    tick={{ fill: theme === 'dark' ? '#d1d5db' : '#374151' }} 
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff',borderColor: theme === 'dark' ? '#374151' : '#e5e7eb',
                      color: theme === 'dark' ? '#f9fafb' : '#111827'
                    }} 
                  />
                  <Bar 
                    dataKey="value" 
                    name="五行强度" 
                    radius={[4, 4, 0, 0]}
                  >
                    {resultData.wuxingData.map((entry: any, index: number) => (
                      <motion.rect 
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        fill={
                          index === 0 ? '#10b981' : // 木 - 绿色
                          index === 1 ? '#f59e0b' : // 火 - 橙色
                          index === 2 ? '#d97706' : // 土 - 棕色
                          index === 3 ? '#6b7280' : // 金 - 灰色
                          '#3b82f6'                 // 水 - 蓝色
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            
            <div className={`mt-4 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              <p>
                根据您的八字分析，五行分布{resultData.wuxingData.some((item: any) => Math.abs(item.value - 50) > 20) ? '略有失衡' : '相对均衡'}，
                {resultData.wuxingData.sort((a: any, b: any) => b.value - a.value)[0].name}元素较为旺盛，
                {resultData.wuxingData.sort((a: any, b: any) => a.value - b.value)[0].name}元素相对较弱。
                建议您在生活中注意五行的平衡，以促进运势的顺畅。
              </p>
            </div>
          </motion.div>
          
          {/* 十神分析 */}
          <motion.div 
            variants={itemVariants}
            className={`p-6 rounded-2xl shadow-lg backdrop-blur-sm ${theme === 'dark' ? 'bg-gray-800/90 border border-gray-700' : 'bg-white/90 border border-gray-200'}`}
          >
            <h2 className={`text-xl font-semibold mb-4 flex items-center ${theme === 'dark' ? 'text-purple-300' : 'text-purple-700'}`}>
              <i className="fa-solid fa-star mr-2"></i>十神分析
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {resultData.shishenData.map((shishen: any, index: number) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className={`p-4 rounded-xl border ${theme === 'dark' ? 'border-gray-700 bg-gray-750/50' : 'border-gray-200 bg-gray-50'}`}
                >
                  <h3 className={`font-medium mb-2 ${theme === 'dark' ? 'text-blue-300' : 'text-blue-700'}`}>
                    {shishen.name}
                  </h3>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                    {shishen.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* 大运分析 */}
          <motion.div 
            variants={itemVariants}
            className={`p-6 rounded-2xl shadow-lg backdrop-blur-sm ${theme === 'dark' ? 'bg-gray-800/90 border border-gray-700' : 'bg-white/90 border border-gray-200'}`}
          >
            <h2 className={`text-xl font-semibold mb-4 flex items-center ${theme === 'dark' ? 'text-amber-300' : 'text-amber-700'}`}>
              <i className="fa-solid fa-road mr-2"></i>大运分析
            </h2>
            
            <div className="space-y-4">
              {resultData.大运.map((period: any, index: number) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                  className={`p-4 rounded-xl border ${theme === 'dark' ? 'border-gray-700 bg-gray-750/50' : 'border-gray-200 bg-gray-50'}`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <h3 className={`font-medium ${theme === 'dark' ? 'text-amber-200' : 'text-amber-700'}`}>
                      {period.period}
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
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* 总结与建议 */}
          <motion.div 
            variants={itemVariants}
            className={`p-6 rounded-2xl shadow-lg backdrop-blur-sm ${theme === 'dark' ? 'bg-gradient-to-br from-blue-900/30 to-purple-900/30 border border-blue-800/30' : 'bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-100'}`}
          >
            <h2 className={`text-xl font-semibold mb-4 flex items-center ${theme === 'dark' ? 'text-blue-300' : 'text-blue-700'}`}>
              <i className="fa-solid fa-lightbulb mr-2"></i>总结与建议
            </h2>
            
            <div className={`space-y-3 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>
              <p>
                综合您的八字命理分析，您的命局{resultData.wuxingData.some((item: any) => Math.abs(item.value - 50) > 20) ? '需要注意五行的平衡' : '整体较为均衡'}，
                在未来的发展中，建议您根据自身五行特点，选择适合自己的发展方向与行业。
              </p>
              <p>
                在大运方面，{resultData.大运[0].period}是您的第一个大运时期，这将是您人生的重要阶段，
                建议您抓住机遇，努力进取，为未来的发展奠定良好的基础。
              </p>
              <p>
                同时，也建议您保持积极乐观的心态，注重自身的道德修养与人际关系的维护，
                这将对您的命运走势产生积极的影响。
              </p>
            </div>
            
            <div className={`mt-4 text-sm italic ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
              注：八字命理分析仅供参考，命运掌握在自己手中，积极的人生态度与努力奋斗才是成功的关键。
            </div>
          </motion.div>
          
          {/* 操作按钮 */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => navigate("/fortune-form?type=ziwei")}
              className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all flex items-center justify-center ${
                theme === 'dark' 
                  ? 'bg-gray-800 hover:bg-gray-700 text-gray-200' 
                  : 'bg-white hover:bg-gray-50 text-gray-800 shadow'
              }`}
            >
              <i className="fa-solid fa-chart-pie mr-2"></i> 测算紫微斗数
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
          <p>八字命理是中国传统命理学的重要组成部分，本测算结果仅供娱乐参考</p>
          <p className="mt-1">命运掌握在自己手中，美好生活需要努力创造</p>
        </motion.div>
      </div>
    </div>
  );
};

export default BaziResult;