import Link from 'next/link';

export default function HomePage() {
    return (
        <div className="min-h-screen bg-[#0f0f12] text-white flex flex-col items-center justify-center p-6 text-center">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-[#2d1b4e] via-transparent to-transparent opacity-50 -z-10" />
            <h1 className="text-5xl md:text-7xl font-black mb-6 bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                مرحباً بك في عالم فيجما
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
                رحلتك لتعلم تصميم واجهات المستخدم (UI) وتجربة المستخدم (UX) تبدأ من هنا. سنقوم معاً بتحويل أفكارك إلى تصاميم احترافية نابضة بالحياة.
            </p>
            <Link href="/CourseContent" className="bg-[#5c37eb] hover:bg-[#4a2bbd] transition-all px-10 py-4 rounded-full text-xl font-bold shadow-[0_0_20px_rgba(92,55,235,0.4)]">
                ابدأ الآن
            </Link>
        </div>
    );
}