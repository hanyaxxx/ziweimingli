import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useTheme } from "@/hooks/useTheme";
import { toast } from "sonner";
import { z } from "zod";

// 定义表单验证模式
const formSchema = z.object({
  name: z.string().min(1, "请输入您的姓名"),
  gender: z.enum(["male", "female"], { errorMap: () => ({ message: "请选择性别" }) }),
  birthYear: z.number().min(1920, "请输入有效的出生年份").max(2025, "出生年份不能超过当前年份"),
  birthMonth: z.number().min(1, "请输入有效的月份").max(12, "请输入有效的月份"),
  birthDay: z.number().min(1, "请输入有效的日期").max(31, "请输入有效的日期"),
  birthHour: z.number().min(0, "请输入有效的时辰").max(23, "请输入有效的时辰"),
  birthMinute: z.number().min(0, "请输入有效的分钟").max(59, "请输入有效的分钟"),
});

type FormData = z.infer<typeof formSchema>;

const FortuneForm = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const fortuneType = searchParams.get("type") || "ziwei";

  // 生成当前年份
  const currentYear = new Date().getFullYear();
  
  // 初始化表单数据
  const [formData, setFormData] = useState<Partial<FormData>>({
    birthYear: currentYear - 25,
    birthMonth: 1,
    birthDay: 1,
    birthHour: 12,
    birthMinute: 0,
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 处理表单输入变化
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    // 根据字段类型转换值
    const processedValue = 
      name === "birthYear" || 
      name === "birthMonth" || 
      name === "birthDay" || 
      name === "birthHour" || 
      name === "birthMinute" 
        ? parseInt(value) 
        : value;
    
    setFormData(prev => ({ ...prev, [name]: processedValue }));
    
    // 清除对应字段的错误
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  // 处理表单提交
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 验证表单
    try {
      formSchema.parse(formData);
    } catch (err) {
      if (err instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        err.errors.forEach(error => {
          newErrors[error.path[0]] = error.message;
        });
        setErrors(newErrors);
        return;
      }
    }
    
    setIsSubmitting(true);
    
    try {
      // 模拟API请求延迟
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 存储表单数据到sessionStorage
      sessionStorage.setItem("fortuneData", JSON.stringify({
        ...formData,
        type: fortuneType
      }));
      
      // 跳转到相应的结果页面
      if (fortuneType === "ziwei") {
        navigate("/ziwei-result");
      } else {
        navigate("/bazi-result");
      }
    } catch (error) {
      toast.error("测算失败，请稍后重试");
    } finally {
      setIsSubmitting(false);
    }
  };

  // 生成年份选项
  const yearOptions = [];
  for (let year = currentYear; year >= 1920; year--) {
    yearOptions.push(year);
  }

  // 生成月份选项
  const monthOptions = Array.from({ length: 12 }, (_, i) => i + 1);
  
  // 生成日期选项（简化处理，实际应根据年月计算）
  const dayOptions = Array.from({ length: 31 }, (_, i) => i + 1);
  
  // 生成小时选项
  const hourOptions = Array.from({ length: 24 }, (_, i) => i);
  
  // 生成分钟选项（每5分钟一个选项）
  const minuteOptions = Array.from({ length: 12 }, (_, i) => i * 5);

  // 动画变体
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <div className={`min-h-screen py-12 px-4 relative ${theme === 'dark' ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      {/* 返回按钮 */}
      <button 
        onClick={() => navigate(-1)} 
        className={`absolute top-5 left-5 p-2 rounded-full ${theme === 'dark' ? 'bg-gray-800 text-gray-200' : 'bg-white text-gray-800'} shadow-md`}
      >
        <i className="fa-solid fa-arrow-left"></i>
      </button>
      
      <div className="max-w-2xl mx-auto">
        {/* 页面标题 */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className={`text-3xl font-bold ${theme === 'dark' ? 'text-amber-300' : 'text-red-800'}`}>
            {fortuneType === "ziwei" ? "紫微斗数测算" : "八字命理测算"}
          </h1>
          <p className={`mt-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            请输入您的个人信息，我们将为您提供专业的命理分析
          </p>
        </motion.div>
        
        {/* 表单卡片 */}
        <motion.div 
          className={`rounded-2xl shadow-xl overflow-hidden backdrop-blur-sm ${theme === 'dark' ? 'bg-gray-800/90 border border-gray-700' : 'bg-white/90 border border-gray-200'}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className={`p-6 ${theme === 'dark' ? 'bg-gradient-to-r from-purple-900/50 to-blue-900/50' : 'bg-gradient-to-r from-red-50 to-amber-50'}`}>
            <h2 className={`text-xl font-semibold ${theme === 'dark' ? 'text-amber-200' : 'text-red-800'}`}>
              个人信息
            </h2>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              请准确填写以下信息以获取准确的测算结果
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              {/* 姓名 */}
              <motion.div variants={itemVariants} className="space-y-2">
                <label htmlFor="name" className={`block font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  姓名 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name || ""}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:outline-none transition-all ${
                    errors.name 
                      ? `border-red-500 ${theme === 'dark' ? 'focus:ring-red-500/50 bg-red-950/30' : 'focus:ring-red-500/30 bg-red-50'}` 
                      : `${theme === 'dark' ? 'border-gray-700 bg-gray-900 focus:ring-blue-500' : 'border-gray-300 bg-gray-50 focus:ring-blue-500'}`
                  }`}
                  placeholder="请输入您的姓名"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
              </motion.div>
              
              {/* 性别 */}
              <motion.div variants={itemVariants} className="space-y-2">
                <label className={`block font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  性别 <span className="text-red-500">*</span>
                </label>
                <div className="flex space-x-4">
                  <label className={`flex items-center space-x-2 cursor-pointer ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    <input
                      type="radio"
                      name="gender"
                      value="male"
                      checked={formData.gender === "male"}
                      onChange={handleChange}
                      className={`accent-blue-500 ${theme === 'dark' ? 'text-blue-500' : 'text-blue-500'}`}
                    />
                    <span>男</span>
                  </label>
                  <label className={`flex items-center space-x-2 cursor-pointer ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    <input
                      type="radio"
                      name="gender"
                      value="female"
                      checked={formData.gender === "female"}
                      onChange={handleChange}
                      className={`accent-blue-500 ${theme === 'dark' ? 'text-blue-500' : 'text-blue-500'}`}
                    />
                    <span>女</span>
                  </label>
                </div>
                {errors.gender && (
                  <p className="text-red-500 text-sm mt-1">{errors.gender}</p>
                )}
              </motion.div>
              
              {/* 出生日期 */}
              <motion.div variants={itemVariants} className="space-y-2">
                <label className={`block font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  出生日期 <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-3 gap-4">
                  <select
                    name="birthYear"
                    value={formData.birthYear || currentYear - 25}
                    onChange={handleChange}
                    className={`px-4 py-3 rounded-xl border focus:ring-2 focus:outline-none transition-all ${
                      errors.birthYear 
                        ? `border-red-500 ${theme === 'dark' ? 'focus:ring-red-500/50 bg-red-950/30' : 'focus:ring-red-500/30 bg-red-50'}` 
                        : `${theme === 'dark' ? 'border-gray-700 bg-gray-900 focus:ring-blue-500' : 'border-gray-300 bg-gray-50 focus:ring-blue-500'}`
                    }`}
                  >
                    {yearOptions.map(year => (
                      <option key={year} value={year}>{year}年</option>
                    ))}
                  </select>
                  <select
                    name="birthMonth"
                    value={formData.birthMonth || 1}
                    onChange={handleChange}
                    className={`px-4 py-3 rounded-xl border focus:ring-2 focus:outline-none transition-all ${
                      errors.birthMonth 
                        ? `border-red-500 ${theme === 'dark' ? 'focus:ring-red-500/50 bg-red-950/30' : 'focus:ring-red-500/30 bg-red-50'}` 
                        : `${theme === 'dark' ? 'border-gray-700 bg-gray-900 focus:ring-blue-500' : 'border-gray-300 bg-gray-50 focus:ring-blue-500'}`
                    }`}
                  >
                    {monthOptions.map(month => (
                      <option key={month} value={month}>{month}月</option>
                    ))}
                  </select>
                  <select
                    name="birthDay"
                    value={formData.birthDay || 1}
                    onChange={handleChange}
                    className={`px-4 py-3 rounded-xl border focus:ring-2 focus:outline-none transition-all ${
                      errors.birthDay 
                        ? `border-red-500 ${theme === 'dark' ? 'focus:ring-red-500/50 bg-red-950/30' : 'focus:ring-red-500/30 bg-red-50'}` 
                        : `${theme === 'dark' ? 'border-gray-700 bg-gray-900 focus:ring-blue-500' : 'border-gray-300 bg-gray-50 focus:ring-blue-500'}`
                    }`}
                  >
                    {dayOptions.map(day => (
                      <option key={day} value={day}>{day}日</option>
                    ))}
                  </select>
                </div>
                {errors.birthYear && (
                  <p className="text-red-500 text-sm mt-1">{errors.birthYear}</p>
                )}
              </motion.div>
              
              {/* 出生时间 */}
              <motion.div variants={itemVariants} className="space-y-2">
                <label className={`block font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  出生时间 <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <select
                    name="birthHour"
                    value={formData.birthHour || 12}
                    onChange={handleChange}
                    className={`px-4 py-3 rounded-xl border focus:ring-2 focus:outline-none transition-all ${
                      errors.birthHour 
                        ? `border-red-500 ${theme === 'dark' ? 'focus:ring-red-500/50 bg-red-950/30' : 'focus:ring-red-500/30 bg-red-50'}` 
                        : `${theme === 'dark' ? 'border-gray-700 bg-gray-900 focus:ring-blue-500' : 'border-gray-300 bg-gray-50 focus:ring-blue-500'}`
                    }`}
                  >
                    {hourOptions.map(hour => (
                      <option key={hour} value={hour}>
                        {hour.toString().padStart(2, '0')}时
                      </option>
                    ))}
                  </select>
                  <select
                    name="birthMinute"
                    value={formData.birthMinute || 0}
                    onChange={handleChange}
                    className={`px-4 py-3 rounded-xl border focus:ring-2 focus:outline-none transition-all ${
                      errors.birthMinute 
                        ? `border-red-500 ${theme === 'dark' ? 'focus:ring-red-500/50 bg-red-950/30' : 'focus:ring-red-500/30 bg-red-50'}` 
                        : `${theme === 'dark' ? 'border-gray-700 bg-gray-900 focus:ring-blue-500' : 'border-gray-300 bg-gray-50 focus:ring-blue-500'}`
                    }`}
                  >
                    {minuteOptions.map(minute => (
                      <option key={minute} value={minute}>
                        {minute.toString().padStart(2, '0')}分
                      </option>
                    ))}
                  </select>
                </div>
                {errors.birthHour && (
                  <p className="text-red-500 text-sm mt-1">{errors.birthHour}</p>
                )}
              </motion.div>
              
              {/* 提交按钮 */}
              <motion.div variants={itemVariants} className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 px-6 rounded-xl font-medium transition-all flex items-center justify-center ${
                    isSubmitting
                      ? `${theme === 'dark' ? 'bg-gray-700 text-gray-400' : 'bg-gray-300 text-gray-600'}`
                      : `bg-gradient-to-r from-red-500 to-amber-500 text-white hover:from-red-600 hover:to-amber-600 focus:ring-2 focus:ring-red-500/50 shadow-lg hover:shadow-xl`
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <i className="fa-solid fa-circle-notch fa-spin mr-2"></i> 测算中...
                    </>
                  ) : (
                    <>
                      开始测算 <i className="fa-solid fa-arrow-right ml-2"></i>
                    </>
                  )}
                </button>
              </motion.div>
            </motion.div>
          </form>
        </motion.div>
        
        {/* 说明文字 */}
        <motion.div 
          className={`mt-8 text-center text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <p>注：我们尊重您的隐私，所有个人信息仅用于本次测算</p>
          <p className="mt-1">测算结果仅供参考，不构成任何形式的人生建议</p>
        </motion.div>
      </div>
    </div>
  );
};

export default FortuneForm;