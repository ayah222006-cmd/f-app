import Link from 'next/link';

export default function TutorialPage() {
    return (
        <div className="bg-[#0f0f12] text-white min-h-screen p-8 rtl flex flex-col items-center" dir="rtl">
            <div className="max-w-4xl w-full text-center">
                <h1 className="text-4xl font-black mb-4 bg-linear-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                    دليل فيجما الشامل (Tutorial)
                </h1>
                <p className="text-gray-400 mb-10 text-lg">شاهد هذا الفيديو لتعلم كيفية استخدام البرنامج من الصفر إلى الاحتراف في جلسة واحدة.</p>

                {/* فيديو يوتيوب */}
                <div className="aspect-video w-full rounded-3xl overflow-hidden border-2 border-white/5 shadow-[0_0_50px_rgba(234,179,8,0.1)] mb-12">
                    <iframe
                        className="w-full h-full"
                        src="https://www.youtube.com/embed/7tC8b9pIqhY"
                        title="Figma Tutorial Video"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen>
                    </iframe>
                </div>

                {/* بطاقات المحتوى */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-right">
                    <div className="bg-[#1a1a20] p-6 rounded-2xl border border-white/5">
                        <h3 className="text-yellow-500 font-bold mb-2">البداية</h3>
                        <p className="text-sm text-gray-400 font-arabic">كيفية إنشاء حساب وضبط مساحة العمل لأول مرة.</p>
                    </div>
                    <div className="bg-[#1a1a20] p-6 rounded-2xl border border-white/5">
                        <h3 className="text-yellow-500 font-bold mb-2">الأدوات</h3>
                        <p className="text-sm text-gray-400 font-arabic">شرح عميق لكل أداة في شريط الأدوات العلوي.</p>
                    </div>
                    <div className="bg-[#1a1a20] p-6 rounded-2xl border border-white/5">
                        <h3 className="text-yellow-500 font-bold mb-2">التصدير</h3>
                        <p className="text-sm text-gray-400 font-arabic">كيفية إرسال تصميمك للمبرمج أو العميل بصيغ مختلفة.</p>
                    </div>
                </div>

                {/* زر العودة السلس لـ Next.js */}
                <Link href="/" className="inline-block mt-12 text-gray-400 hover:text-white underline transition-all">
                    العودة للفهرس لمتابعة الدروس التفصيلية
                </Link>
            </div>
        </div>
    );
}