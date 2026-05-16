export default function Lesson2() {
    return (
        <div className="bg-[#0f0f12] text-white min-h-screen p-8 rtl pb-20" dir="rtl">
            <h1 className="text-4xl font-bold text-center mb-10 text-transparent bg-clip-text bg-linear-to-l from-purple-400 to-blue-400">الدرس الثاني: أدوات التصميم والجماليات</h1>

            {/* الفيديو المضاف للدرس الثاني */}
            <div className="max-w-4xl mx-auto mb-12 aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <iframe className="w-full h-full" src="https://www.youtube.com/embed/_SK2L3Nns_s" title="YouTube video" frameBorder="0" allowFullScreen></iframe>
            </div>

            <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <article className="bg-[#1a1a20] p-8 rounded-3xl border border-white/5">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">الألوان والخطوط</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-[#25252d] p-4 rounded-xl border border-purple-500/20">
                                <h4 className="text-purple-400 font-bold mb-2 text-lg">الألوان</h4>
                                <p className="text-sm text-gray-300 leading-relaxed">تعرف على نظام HEX وكيفية استخدام القطارة (Eyedropper) واختصارها (I).</p>
                            </div>
                            <div className="bg-[#25252d] p-4 rounded-xl border border-blue-500/20">
                                <h4 className="text-blue-400 font-bold mb-2 text-lg">الخطوط</h4>
                                <p className="text-sm text-gray-300 leading-relaxed">اجعل المسافة بين الأسطر (Line Height) مريحة للعين بنسبة 140%.</p>
                            </div>
                        </div>
                    </article>
                </div>
                <div className="bg-linear-to-br from-[#1e1b4b] to-[#312e81] p-6 rounded-3xl h-fit border border-white/10">
                    <h3 className="font-bold text-xl mb-4">أدوات التصميم 🛠️</h3>
                    <ul className="space-y-3 text-sm text-gray-300">
                        <li>• أداة القلم (P) لرسم المنحنيات.</li>
                        <li>• أداة النص (T) للكتابة السريعة.</li>
                        <li>• أداة التكبير (Z) للتنقل الدقيق.</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}