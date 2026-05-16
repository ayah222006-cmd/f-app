"use client";
import Link from 'next/link';

export default function CourseContent() {
    const lessons = [
        { title: "الدرس الأول: الأساسيات والواجهة", path: "/lessons/lesson1" },
        { title: "الدرس الثاني: أدوات التصميم والألوان", path: "/lessons/lesson2" },
        { title: "الدرس الثالث: الاحتراف والربط", path: "/lessons/lesson3" },
        { title: "المشروع العملي النهائي", path: "/task" }
    ];

    return (
        <div className="min-h-screen bg-[#0f0f12] text-white py-20 px-6 rtl" dir="rtl">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold mb-4 text-center text-purple-400 font-arabic">فهرس الدورة</h2>
                <p className="text-center text-gray-500 mb-12">اتبع الدروس بالتسلسل للوصول إلى الاحتراف</p>

                {/* قائمة الدروس الأساسية */}
                <div className="space-y-4 mb-12">
                    {lessons.map((lesson, i) => (
                        <Link key={i} href={lesson.path} className="block">
                            <div className="p-6 bg-[#1a1a20] border border-white/10 rounded-2xl hover:border-purple-500 hover:bg-[#25252d] transition-all flex justify-between items-center group shadow-sm">
                                <div className="flex items-center gap-6">
                                    <span className="text-gray-600 font-mono text-xl group-hover:text-purple-500 transition-colors">0{i + 1}</span>
                                    <span className="text-xl font-semibold group-hover:text-white transition-colors">{lesson.title}</span>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-purple-500/20 group-hover:text-purple-400 transition-all">
                                    <span className="text-xl">←</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* خط فاصل قبل التوتوريال */}
                <div className="flex items-center gap-4 mb-8 opacity-20">
                    <div className="h-px bg-white flex-1"></div>
                    <span className="text-xs font-mono uppercase tracking-widest text-yellow-500">مصادر إضافية</span>
                    <div className="h-px bg-white flex-1"></div>
                </div>

                {/* زر التوتوريال في الأسفل */}
                <Link href="/tutorial">
                    <div className="p-px rounded-2xl bg-linear-to-r from-yellow-500/50 to-orange-500/50 hover:from-yellow-500 hover:to-orange-500 transition-all shadow-lg">
                        <div className="bg-[#1a1a20] p-6 rounded-[calc(1rem-1px)] flex justify-between items-center group">
                            <div className="flex items-center gap-4">
                                <div className="bg-yellow-500/10 p-3 rounded-xl group-hover:bg-yellow-500/20 transition-colors">
                                    <span className="text-2xl">📺</span>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-yellow-500">دليل فيجما الشامل (Tutorial)</h3>
                                    <p className="text-sm text-gray-400">شرح سريع للبرنامج بالكامل لمراجعة ما تعلمته</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="hidden md:block text-xs text-gray-500">فيديو 40 دقيقة</span>
                                <span className="text-yellow-500 text-2xl group-hover:-translate-x-1.25 transition-transform">←</span>
                            </div>
                        </div>
                    </div>
                </Link>

                <p className="mt-8 text-center text-gray-600 text-xs font-arabic">
                    تأكد من تسليم المشروع النهائي بعد الانتهاء من مشاهدة كافة المحتويات.
                </p>
            </div>
        </div>
    );
}