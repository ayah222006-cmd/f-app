export default function TaskPage() {
    return (
        <div className="bg-[#0f0f12] min-h-screen text-white p-8 rtl text-center flex flex-col items-center justify-center" dir="rtl">
            <div className="max-w-3xl w-full">
                {/* أيقونة تعبيرية بدلاً من الصورة */}
                <div className="text-6xl mb-6 text-blue-400 italic">Figma Project</div>

                <h1 className="text-4xl font-bold mb-6 text-blue-400 font-arabic">المشروع العملي النهائي 🏆</h1>

                <div className="bg-[#1a1a20] border border-white/10 p-10 rounded-3xl mb-10 shadow-2xl text-right">
                    <h2 className="text-2xl font-bold mb-6 text-purple-400">المطلوب تنفيذه:</h2>
                    <ul className="space-y-4 text-lg text-gray-300">
                        <li className="flex items-start gap-3">
                            <span className="text-purple-500 font-bold">•</span>
                            تجهيز إطار (Frame) بمقاس iPhone 14/15 Pro.
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-purple-500 font-bold">•</span>
                            بناء شاشة عرض منتج (Product Page) تحتوي على اسم المنتج، وصف، وسعر.
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-purple-500 font-bold">•</span>
                            تطبيق ميزة الـ <strong className="text-white">Auto Layout</strong> على الأزرار وحقول النصوص.
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-purple-500 font-bold">•</span>
                            استخدام <strong className="text-white">Color Styles</strong> للألوان الأساسية (Primary) والثانوية (Secondary).
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-purple-500 font-bold">•</span>
                            ربط زر "أضف إلى السلة" بشاشة نجاح العملية باستخدام الـ <strong className="text-white">Prototype</strong>.
                        </li>
                    </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                    <div className="bg-purple-900/10 p-5 rounded-2xl border border-purple-500/20">
                        <p className="text-sm text-purple-300">💡 نصيحة: اهتم بالمسافات (Spacing) واجعلها من مضاعفات رقم 8.</p>
                    </div>
                    <div className="bg-blue-900/10 p-5 rounded-2xl border border-blue-500/20">
                        <p className="text-sm text-blue-300">🚀 مهارة: تأكد من تسمية الطبقات (Layers) بشكل منظم قبل التسليم.</p>
                    </div>
                </div>

                <button className="bg-linear-to-r from-purple-600 to-blue-600 text-white px-16 py-4 rounded-full font-bold text-xl hover:scale-105 hover:shadow-[0_0_30px_rgba(92,55,235,0.3)] transition-all">
                    إرسال رابط المشروع (Figma Link)
                </button>
            </div>
        </div>
    );
}