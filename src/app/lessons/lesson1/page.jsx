export default function Lesson1() {
    return (
        <div className="bg-[#0f0f12] text-white min-h-screen p-8 rtl" dir="rtl">
            <header className="max-w-4xl mx-auto mb-12">
                <h1 className="text-4xl font-bold text-purple-400 mb-4">الدرس الأول: مفهوم UI/UX وواجهة فيجما</h1>
                <div className="aspect-video w-full rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                    <iframe className="w-full h-full" src="https://www.youtube.com/embed/vWVQp2Qshmc" title="YouTube video player" frameBorder="0" allowFullScreen></iframe>
                </div>
            </header>

            <section className="max-w-4xl mx-auto space-y-12">
                <div className="bg-[#1a1a20] p-8 rounded-3xl border border-white/5">
                    <h2 className="text-2xl font-bold mb-4 border-r-4 border-purple-500 pr-4">1. ما هو UI/UX؟</h2>
                    <p className="text-gray-300 leading-loose">
                        الـ UX هو الأساس الهيكلي (الهيكل العظمي)، والـ UI هو المظهر الخارجي (الملابس والجمال). لا يمكن لأحدهما النجاح دون الآخر.
                        يركز الـ UX على "كيف يشعر المستخدم؟" بينما يركز الـ UI على "كيف يبدو المنتج؟".
                    </p>
                </div>

                <div className="bg-[#1a1a20] p-8 rounded-3xl border border-white/5">
                    <h2 className="text-2xl font-bold mb-4 border-r-4 border-blue-500 pr-4">2. تحميل وفتح ملف جديد</h2>
                    <ul className="list-disc list-inside space-y-3 text-gray-300">
                        <li>فتح ملف من جهازك بصيغة (.fig) عبر السحب والإفلات.</li>
                        <li>استيراد ملفات Sketch و Adobe XD مباشرة.</li>
                        <li>استخدام زر Import في الزاوية العلوية اليمنى.</li>
                    </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-purple-900/20 p-6 rounded-2xl border border-purple-500/30">
                        <h3 className="font-bold mb-2">شريط الأدوات (Toolbar)</h3>
                        <p className="text-sm text-gray-300 text-justify">يحتوي على أدوات الرسم الأساسية (الأشكال، النصوص، القلم) وأدوات المشاركة والتشغيل.</p>
                    </div>
                    <div className="bg-blue-900/20 p-6 rounded-2xl border border-blue-500/30">
                        <h3 className="font-bold mb-2">اللوحة اليمنى (Properties)</h3>
                        <p className="text-sm text-gray-300 text-justify">للتحكم في التصميم (الأبعاد والألوان) والنموذج التفاعلي (Prototype).</p>
                    </div>
                </div>
            </section>
        </div>
    );
}