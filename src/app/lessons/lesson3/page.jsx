export default function Lesson3() {
    return (
        <div className="bg-[#0f0f12] text-white min-h-screen p-8 rtl pb-20" dir="rtl">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold text-blue-400 mb-10">الدرس الثالث: الاحتراف والربط</h1>

                <div className="space-y-12">
                    {/* الفقرة الأولى */}
                    <div className="bg-[#1a1a20] p-8 rounded-3xl border-r-4 border-purple-500">
                        <h2 className="text-2xl font-bold mb-4">1. الـ Auto Layout (Shift + A)</h2>
                        <p className="text-gray-300 mb-6">المستطيل سيتمدد من تلقاء نفسه بمجرد كتابة نص أطول! هذا هو سر التصميم المستجيب.</p>
                        {/* فيديو تحت أول فقرة */}
                        <div className="aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-lg">
                            <iframe className="w-full h-full" src="https://www.youtube.com/embed/3L_PRtlDyAg" title="Auto Layout Video" frameBorder="0" allowFullScreen></iframe>
                        </div>
                    </div>

                    {/* الفقرة الثانية */}
                    <div className="bg-[#1a1a20] p-8 rounded-3xl border-r-4 border-blue-500">
                        <h2 className="text-2xl font-bold mb-4">2. الـ Prototype (النموذج التفاعلي)</h2>
                        <p className="text-gray-300 mb-6">حوّل الصور الثابتة إلى تطبيق حقيقي ليعاينه العميل. استخدم Smart Animate لتحركات انسيابية.</p>
                        {/* فيديو تحت ثاني فقرة */}
                        <div className="aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-lg">
                            <iframe className="w-full h-full" src="https://www.youtube.com/embed/1hJjyL0o7vg" title="Prototype Video" frameBorder="0" allowFullScreen></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}