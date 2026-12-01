// ==========================================
// TỆP ĐIỀU KHIỂN CHÍNH: GIAO DIỆN & TƯƠNG TÁC
// ==========================================

// 1. Quản lý Dark Mode (Chế độ tối)
function toggleTheme() {
    document.documentElement.classList.toggle('dark');
    const icon = document.getElementById('theme-icon');
    if (document.documentElement.classList.contains('dark')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// 2. Hàm chuyển đổi các khung hiển thị chính
window.showView = function(viewId) {
    ['view-home', 'view-curriculum', 'view-lesson'].forEach(v => {
        const el = document.getElementById(v);
        if(el) el.classList.add('hidden');
    });
    const target = document.getElementById(viewId);
    if(target) {
        target.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// 3. Hàm chọn lớp và vẽ danh sách bài học
window.selectGrade = function(grade) {
    try {
        const gradeKey = (typeof grade === 'number' || !isNaN(grade)) ? 'Lớp ' + grade : grade;
        const curView = document.getElementById('view-curriculum');
        if(!curView) return;

        // Dữ liệu lấy từ tệp danh_muc_cac_lop.js
        const data = typeof gradeDataMap !== 'undefined' ? gradeDataMap[gradeKey] : null;

        if (!data || data.length === 0) {
            curView.innerHTML = `
                <div class="flex flex-col items-center justify-center h-[70vh] text-center px-4">
                    <i class="fa-solid fa-person-digging text-6xl text-amber-400 mb-6 animate-bounce"></i>
                    <h2 class="text-3xl font-bold text-slate-800 dark:text-white mb-3">Nội dung đang được cập nhật</h2>
                    <p class="text-slate-500 dark:text-gray-400 mb-8 max-w-md mx-auto">Dữ liệu khóa học cho ${gradeKey} sẽ sớm được tải lên!</p>
                </div>
            `;
            showView('view-curriculum');
            return;
        }

        let htmlContent = `
            <div class="max-w-5xl mx-auto px-4 py-8">
                <h1 class="text-3xl font-extrabold text-slate-800 dark:text-white mb-8 border-l-4 border-blue-500 pl-4">Chương trình ${gradeKey}</h1>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        `;
        
        data.forEach(chapter => {
            htmlContent += `
                <div class="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-gray-700 hover:shadow-xl transition-all">
                    <div class="w-12 h-12 rounded-xl bg-gradient-to-br ${chapter.color || 'from-blue-500 to-blue-700'} text-white flex items-center justify-center text-xl mb-5">
                        <i class="fa-solid ${chapter.icon || 'fa-book'}"></i>
                    </div>
                    <h2 class="text-xl font-bold text-slate-800 dark:text-white mb-4">${chapter.title}</h2>
                    <ul class="space-y-2">
            `;
            chapter.lessons.forEach(lesson => {
                htmlContent += `
                        <li>
                            <button onclick="openLesson('${lesson.id}', '${lesson.name}')" class="w-full text-left px-3 py-2.5 rounded-lg text-sm text-slate-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-700 hover:text-blue-600 transition-colors flex items-center gap-3">
                                <i class="fa-solid fa-play text-xs text-blue-400"></i> ${lesson.name}
                            </button>
                        </li>
                `;
            });
            htmlContent += `</ul></div>`;
        });
        htmlContent += `</div></div>`;
        
        curView.innerHTML = htmlContent;
        showView('view-curriculum');
        
    } catch (err) {
        console.error("Lỗi:", err);
        alert("Có lỗi khi tải dữ liệu lớp học.");
    }
};

// 4. Hàm mở bài học vào màn hình Split-screen (Hoặc cơ bản)
window.openLesson = function(lessonId, lessonName) {
    // Dữ liệu lấy từ tệp noi_dung_chi_tiet.js
    if (typeof lessonContents !== 'undefined' && lessonContents[lessonId]) {
        const data = lessonContents[lessonId];
        const contentHTML = `
            <div class="mb-6 border-b border-gray-200 dark:border-gray-700 pb-4">
                <span class="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs font-bold rounded-full mb-3">${data.chapterInfo}</span>
                <h2 class="text-3xl font-bold text-slate-800 dark:text-white">${data.title}</h2>
            </div>
            ${data.noidung}
        `;
        
        // Mở thẳng vào chế độ chia đôi Video/Nội dung
        openSplitLesson(lessonName, contentHTML);
    } else {
        alert("Nội dung bài học này đang được biên soạn!");
    }
};

// 5. Quản lý Màn hình chia đôi (Split-Screen Overlay)
window.openSplitLesson = function(title, html) {
    const overlay = document.getElementById('splitLessonOverlay');
    const contentBox = document.getElementById('splitLessonContent');
    if(overlay && contentBox) {
        contentBox.innerHTML = html;
        overlay.classList.remove('hidden');
        overlay.classList.add('flex');
    }
};

window.closeSplitLesson = function() {
    const overlay = document.getElementById('splitLessonOverlay');
    if(overlay) {
        overlay.classList.add('hidden');
        overlay.classList.remove('flex');
    }
};

// 6. Quản lý Modal Web Liên kết
window.openLinksModal = function() {
    const modal = document.getElementById('links-modal');
    if(modal) modal.classList.remove('hidden');
};

window.closeLinksModal = function(e) {
    const modal = document.getElementById('links-modal');
    if(modal) modal.classList.add('hidden');
};
