// ==========================================
// File: ND CẬP NHẬT/noi_dung_chi_tiet.js
// Mục đích: Chứa nội dung chi tiết bài học (Lý thuyết, Ảnh SGK)
// ==========================================

const lessonContents = {
    "c0-l0": {
        title: "Hóa học và Phương pháp nghiên cứu",
        chapterInfo: "Mở đầu",
        noidung: `
        <div class="prose dark:prose-invert max-w-none font-light">
            <div class="p-5 bg-slate-50 dark:bg-gray-800 rounded-xl border border-slate-200 dark:border-gray-700 mb-6">
                <h3 class="text-xl font-bold text-slate-800 dark:text-white mb-3">1. Đối tượng nghiên cứu & Vai trò</h3>
                <p>Hóa học nghiên cứu 4 khía cạnh chính của chất: <strong>Thành phần, Cấu trúc, Tính chất, và Sự biến đổi</strong>.</p>
                <p>Hóa học phục vụ đời sống: Sản xuất phân bón, vật liệu, thuốc chữa bệnh, năng lượng mặt trời...</p>
                <img src="./images/hinh-1.png" alt="Liên hệ Hóa học" class="w-full max-w-md mx-auto rounded-lg shadow-md my-4 object-contain">
                <p class="text-center text-sm text-gray-500 mb-2"><i>Hình 1: Mối liên hệ giữa hóa học và khoa học tự nhiên khác</i></p>
            </div>
            
            <div class="p-5 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800 mb-6">
                <h3 class="text-xl font-bold text-blue-700 dark:text-blue-300 mb-3">2. Quy trình nghiên cứu (7 Bước)</h3>
                <ul class="list-decimal pl-5 space-y-2">
                    <li>Quan sát và đặt câu hỏi.</li>
                    <li>Đặt ra giả thuyết khoa học.</li>
                    <li>Lập kế hoạch thí nghiệm.</li>
                    <li>Tiến hành thí nghiệm.</li>
                    <li>Phân tích kết quả.</li>
                    <li>So sánh kết quả với giả thuyết.</li>
                    <li>Báo cáo kết quả.</li>
                </ul>
            </div>

            <div class="p-5 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800 mb-6">
                <h3 class="text-xl font-bold text-emerald-700 dark:text-emerald-400 mb-3">🎯 KẾT LUẬN BẢN CHẤT</h3>
                <p>Phương pháp thực nghiệm đóng vai trò cốt lõi. Mọi giả thuyết, mô hình hóa đều phải được kiểm chứng bằng thực nghiệm để tìm ra quy luật.</p>
            </div>
        </div>
        `
    },

    "c1-l1": {
        title: "Thành phần của nguyên tử",
        chapterInfo: "Chương 1 - Bài 1",
        noidung: `
        <div class="prose dark:prose-invert max-w-none font-light">
            <div class="p-5 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800 mb-6">
                <h3 class="text-xl font-bold text-blue-700 dark:text-blue-300 mb-3">1. Cấu trúc chung</h3>
                <ul class="list-disc pl-5">
                    <li><strong>Hạt nhân:</strong> Chứa Proton (p, mang điện tích +1, khối lượng ~1 amu) và Neutron (n, không mang điện, ~1 amu).</li>
                    <li><strong>Vỏ nguyên tử:</strong> Chứa Electron (e, mang điện tích -1, khối lượng ~0,00055 amu).</li>
                </ul>
                <p>Nguyên tử luôn trung hòa điện nên: <strong>Số proton = Số electron</strong>.</p>
            </div>
            
            <img src="./images/hinh-1-2.png" alt="Thí nghiệm Rutherford" class="w-full max-w-md mx-auto rounded-lg shadow-md mb-2 object-contain">
            <p class="text-center text-sm text-gray-500 mb-6"><i>Hình 1.2: Thí nghiệm bắn phá lá vàng của Rutherford</i></p>

            <div class="p-5 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800 mb-6">
                <h3 class="text-xl font-bold text-emerald-700 dark:text-emerald-400 mb-3">🎯 KẾT LUẬN BẢN CHẤT</h3>
                <p>Khối lượng nguyên tử tập trung gần như toàn bộ ở <strong>hạt nhân</strong> (do electron quá nhẹ). Tuy nhiên, kích thước hạt nhân lại vô cùng nhỏ bé so với không gian của <strong>vỏ nguyên tử</strong>. Hạt nhân nhỏ như hạt cát giữa sân vận động, nhưng lại nặng bằng toàn bộ sân vận động đó!</p>
            </div>
        </div>
        `
    },

    "c1-l2": {
        title: "Nguyên tố hóa học & Đồng vị",
        chapterInfo: "Chương 1 - Bài 2",
        noidung: `
        <div class="prose dark:prose-invert max-w-none font-light">
            <div class="p-5 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl border border-indigo-100 dark:border-indigo-800 mb-6">
                <h3 class="text-xl font-bold text-indigo-700 dark:text-indigo-300 mb-3">1. Nguyên tố và Kí hiệu</h3>
                <p><strong>Nguyên tố hóa học:</strong> Là tập hợp các nguyên tử có cùng số đơn vị điện tích hạt nhân (Z).</p>
                <p><strong>Kí hiệu nguyên tử:</strong> ${}_Z^A X$. Trong đó Z là Số hiệu nguyên tử (quyết định nguyên tố), A là Số khối (A = Z + N).</p>
            </div>
            
            <div class="p-5 bg-slate-50 dark:bg-gray-800 rounded-xl border border-slate-200 dark:border-gray-700 mb-6">
                <h3 class="text-xl font-bold text-slate-800 dark:text-white mb-3">2. Đồng vị & Nguyên tử khối</h3>
                <p><strong>Đồng vị:</strong> Các nguyên tử có cùng số Proton (Z) nhưng khác nhau số Neutron (N), dẫn đến số khối A khác nhau.</p>
                <img src="./images/hinh-2-2.png" alt="Đồng vị Hydrogen" class="w-full max-w-md mx-auto rounded-lg shadow-md my-4 object-contain">
                <p class="text-center text-sm text-gray-500 mb-4"><i>Hình 2.2: Ba đồng vị của Hydrogen (Protium, Deuterium, Tritium)</i></p>
                <p><strong>Nguyên tử khối trung bình:</strong> Đo bằng phổ khối lượng, tính theo % tỉ lệ các đồng vị trong tự nhiên.</p>
            </div>

            <div class="p-5 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800 mb-6">
                <h3 class="text-xl font-bold text-emerald-700 dark:text-emerald-400 mb-3">🎯 KẾT LUẬN BẢN CHẤT</h3>
                <p>Vì các đồng vị có số electron giống nhau nên <strong>tính chất hóa học của chúng hoàn toàn giống nhau</strong>. Chúng chỉ khác nhau chút ít về tính chất vật lý (do khối lượng nặng nhẹ khác nhau).</p>
            </div>
        </div>
        `
    },

    "c1-l3": {
        title: "Cấu trúc vỏ electron nguyên tử",
        chapterInfo: "Chương 1 - Bài 3",
        noidung: `
        <div class="prose dark:prose-invert max-w-none font-light">
            <div class="p-5 bg-purple-50 dark:bg-purple-900/20 rounded-xl border border-purple-100 dark:border-purple-800 mb-6">
                <h3 class="text-xl font-bold text-purple-700 dark:text-purple-300 mb-3">1. Hình dáng Orbital (AO)</h3>
                <p><strong>AO s:</strong> Hình cầu, hạt nhân ở tâm.</p>
                <p><strong>AO p:</strong> Hình số 8 nổi, hướng theo các trục tọa độ Px, Py, Pz.</p>
                <img src="./images/hinh-3-3.png" alt="Hình dáng Orbital" class="w-full max-w-md mx-auto rounded-lg shadow-md my-4 object-contain">
                <p class="text-center text-sm text-gray-500 mb-2"><i>Hình 3.3: Hình dạng AO s và p</i></p>
            </div>
            
            <div class="p-5 bg-slate-50 dark:bg-gray-800 rounded-xl border border-slate-200 dark:border-gray-700 mb-6">
                <h3 class="text-xl font-bold text-slate-800 dark:text-white mb-3">2. Viết cấu hình Electron</h3>
                <p>Tuân thủ 3 nguyên tắc:</p>
                <ul class="list-disc pl-5 space-y-1">
                    <li><strong>Nguyên lí vững bền:</strong> Sắp xếp e theo mức năng lượng từ thấp đến cao (1s &rarr; 2s &rarr; 2p &rarr; 3s &rarr; 3p &rarr; 4s...).</li>
                    <li><strong>Nguyên lí Pauli:</strong> Tối đa 2 e trên 1 AO, phải ngược chiều tự quay.</li>
                    <li><strong>Quy tắc Hund:</strong> Phân bố sao cho số e độc thân là tối đa.</li>
                </ul>
            </div>

            <div class="p-5 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800 mb-6">
                <h3 class="text-xl font-bold text-emerald-700 dark:text-emerald-400 mb-3">🎯 KẾT LUẬN BẢN CHẤT</h3>
                <p>Đặc điểm electron lớp ngoài cùng quyết định tính chất: Có <strong>1-3 e</strong> là Kim loại; có <strong>5-7 e</strong> là Phi kim; có <strong>8 e</strong> là Khí hiếm (trơ).</p>
            </div>
        </div>
        `
    },

    "c1-l4": {
        title: "Ôn tập Chương 1",
        chapterInfo: "Chương 1 - Bài 4",
        noidung: `
        <div class="prose dark:prose-invert max-w-none font-light text-center py-10">
            <i class="fa-solid fa-layer-group text-6xl text-blue-400 mb-6"></i>
            <h2 class="text-2xl font-bold text-slate-800 dark:text-white mb-4">Hệ thống hóa Hệ Hạt & Vỏ Nguyên Tử</h2>
            <p class="text-slate-600 dark:text-gray-400 mb-6">Bạn hãy xem lại các sơ đồ tư duy trong SGK và làm bài tập tổng hợp để củng cố các nguyên tắc sắp xếp electron.</p>
        </div>
        `
    },

    "c2-l5": {
        title: "Cấu tạo bảng tuần hoàn",
        chapterInfo: "Chương 2 - Bài 5",
        noidung: `
        <div class="prose dark:prose-invert max-w-none font-light">
            <div class="p-5 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl border border-indigo-100 dark:border-indigo-800 mb-6">
                <h3 class="text-xl font-bold text-indigo-700 dark:text-indigo-300 mb-3">1. Nguyên tắc sắp xếp</h3>
                <ul class="list-disc pl-5 space-y-2">
                    <li>Xếp theo chiều tăng dần <strong>điện tích hạt nhân</strong>.</li>
                    <li><strong>Chu kì (Hàng ngang):</strong> Gồm các nguyên tử có cùng số lớp electron. Bảng có 7 chu kì.</li>
                    <li><strong>Nhóm (Cột dọc):</strong> Gồm các nguyên tử có cùng số electron hóa trị (cấu hình tương tự nhau). Bảng có 18 cột (8 nhóm A, 8 nhóm B).</li>
                </ul>
                <img src="./images/hinh-5-1.png" alt="Bảng tuần hoàn Mendeleev" class="w-full max-w-md mx-auto rounded-lg shadow-md my-4 object-contain">
                <p class="text-center text-sm text-gray-500 mb-2"><i>Hình 5.1: Bảng tuần hoàn của D.I. Mendeleev (1869)</i></p>
            </div>

            <div class="p-5 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800 mb-6">
                <h3 class="text-xl font-bold text-emerald-700 dark:text-emerald-400 mb-3">🎯 KẾT LUẬN BẢN CHẤT</h3>
                <p>Khối s, p (Nhóm A) quyết định tính Kim loại - Phi kim điển hình. Khối d, f (Nhóm B) là các kim loại chuyển tiếp.</p>
            </div>
        </div>
        `
    },
    
    "c2-l6": {
        title: "Sự biến đổi tính chất nguyên tử",
        chapterInfo: "Chương 2 - Bài 6",
        noidung: `
        <div class="prose dark:prose-invert max-w-none font-light">
            <div class="p-5 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-100 dark:border-amber-800 mb-6">
                <h3 class="text-xl font-bold text-amber-700 dark:text-amber-300 mb-3">Quy luật Chu kì & Nhóm</h3>
                <p>• <strong>Bán kính nguyên tử:</strong> Giảm trong 1 Chu kì (từ trái sang phải do Z tăng), Tăng trong 1 Nhóm A (từ trên xuống dưới do số lớp tăng).</p>
                <img src="./images/hinh-6-2.png" alt="Bảng Bán Kính" class="w-full max-w-lg mx-auto rounded-lg shadow-md my-4 object-contain">
                <p>• <strong>Độ âm điện & Tính phi kim:</strong> Tăng trong 1 Chu kì, Giảm trong 1 Nhóm A (Tỉ lệ nghịch với Bán kính).</p>
                <img src="./images/hinh-6-4.png" alt="Độ âm điện" class="w-full max-w-md mx-auto rounded-lg shadow-md my-4 object-contain">
            </div>

            <div class="p-5 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800 mb-6">
                <h3 class="text-xl font-bold text-emerald-700 dark:text-emerald-400 mb-3">🎯 KẾT LUẬN BẢN CHẤT</h3>
                <p>Fluorine (F) ở góc trên bên phải là "trùm" phi kim: Độ âm điện lớn nhất, bán kính nhỏ nhất. Càng gần F tính phi kim càng mạnh.</p>
            </div>
        </div>
        `
    },

    "c2-l7": {
        title: "Sự biến đổi thành phần & Oxide",
        chapterInfo: "Chương 2 - Bài 7",
        noidung: `
        <div class="prose dark:prose-invert max-w-none font-light">
            <div class="p-5 bg-slate-50 dark:bg-gray-800 rounded-xl border border-slate-200 dark:border-gray-700 mb-6">
                <h3 class="text-xl font-bold text-slate-800 dark:text-white mb-3">Hóa trị và Tính Acid - Base</h3>
                <p>Trong một chu kì, từ trái sang phải:</p>
                <ul class="list-disc pl-5">
                    <li>Hóa trị cao nhất với Oxygen tăng từ I đến VII.</li>
                    <li><strong>Tính Base giảm dần, tính Acid tăng dần</strong>.</li>
                </ul>
            </div>

            <div class="p-5 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800 mb-6">
                <h3 class="text-xl font-bold text-emerald-700 dark:text-emerald-400 mb-3">🎯 KẾT LUẬN BẢN CHẤT</h3>
                <p>Chu kì 3 là thước đo chuẩn: Na (Base mạnh) &rarr; Mg (Base yếu) &rarr; <strong>Al (Lưỡng tính)</strong> &rarr; Si (Acid yếu) &rarr; P (Acid TB) &rarr; S (Acid mạnh) &rarr; Cl (Acid rất mạnh).</p>
            </div>
        </div>
        `
    },

    "c2-l8": {
        title: "Định luật tuần hoàn",
        chapterInfo: "Chương 2 - Bài 8",
        noidung: `
        <div class="prose dark:prose-invert max-w-none font-light text-center py-10">
            <p class="text-xl font-medium text-slate-700 dark:text-gray-300">Tính chất của nguyên tố, đơn chất và hợp chất biến đổi tuần hoàn theo chiều tăng của điện tích hạt nhân.</p>
            <p class="mt-4 text-blue-600">Vị trí &harr; Cấu hình electron &harr; Tính chất hóa học</p>
        </div>
        `
    },
    
    "c2-l9": { title: "Ôn tập Chương 2", chapterInfo: "Chương 2 - Bài 9", noidung: `<div class="text-center py-10"><p>Ôn tập hệ thống quy luật biến thiên.</p></div>` },

    "c3-l10": {
        title: "Quy tắc Octet",
        chapterInfo: "Chương 3 - Bài 10",
        noidung: `
        <div class="prose dark:prose-invert max-w-none font-light">
            <div class="p-5 bg-purple-50 dark:bg-purple-900/20 rounded-xl border border-purple-100 dark:border-purple-800 mb-6">
                <p>Khi hình thành liên kết hóa học, các nguyên tử có xu hướng nhường, nhận hoặc góp chung electron để đạt tới cấu hình electron bền vững của khí hiếm (<strong>8 electron lớp ngoài cùng</strong> hoặc 2 e của He).</p>
            </div>
        </div>
        `
    },

    "c3-l11": {
        title: "Liên kết Ion",
        chapterInfo: "Chương 3 - Bài 11",
        noidung: `
        <div class="prose dark:prose-invert max-w-none font-light">
            <div class="p-5 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800 mb-6">
                <h3 class="text-xl font-bold text-blue-700 dark:text-blue-300 mb-3">1. Bản chất</h3>
                <p>Hình thành bởi <strong>lực hút tĩnh điện</strong> giữa Cation (do kim loại nhường e) và Anion (do phi kim nhận e).</p>
                <img src="./images/hinh-11-1.png" alt="Mạng tinh thể NaCl" class="w-full max-w-md mx-auto rounded-lg shadow-md my-4 object-contain">
            </div>

            <div class="p-5 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800 mb-6">
                <h3 class="text-xl font-bold text-emerald-700 dark:text-emerald-400 mb-3">🎯 KẾT LUẬN BẢN CHẤT</h3>
                <p>Tinh thể ion (như NaCl) có lực hút đan xen rất mạnh nên ở <strong>thể rắn</strong>, khó nóng chảy, và <strong>dẫn điện</strong> khi tan trong nước/nóng chảy (do ion tự do di chuyển).</p>
            </div>
        </div>
        `
    },

    "c3-l12": {
        title: "Liên kết Cộng hóa trị",
        chapterInfo: "Chương 3 - Bài 12",
        noidung: `
        <div class="prose dark:prose-invert max-w-none font-light">
            <div class="p-5 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl border border-indigo-100 dark:border-indigo-800 mb-6">
                <h3 class="text-xl font-bold text-indigo-700 dark:text-indigo-300 mb-3">1. Xen phủ & Độ bền</h3>
                <p>• Hình thành do <strong>sự dùng chung</strong> cặp electron.</p>
                <p>• <strong>Liên kết Sigma (σ):</strong> Xen phủ dọc trục, rất bền.</p>
                <p>• <strong>Liên kết Pi (π):</strong> Xen phủ bên, kém bền.</p>
                <img src="./images/hinh-12-9.png" alt="Xen phủ trục" class="w-full max-w-md mx-auto rounded-lg shadow-md my-4 object-contain">
            </div>

            <div class="p-5 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800 mb-6">
                <h3 class="text-xl font-bold text-emerald-700 dark:text-emerald-400 mb-3">🎯 KẾT LUẬN BẢN CHẤT</h3>
                <p>Mọi liên kết đơn đều là <strong>1σ</strong>. Liên kết đôi = <strong>1σ + 1π</strong>. Liên kết ba = <strong>1σ + 2π</strong>.</p>
                <p>Phân cực hay không do chênh lệch độ âm điện (< 0,4 là không phân cực).</p>
            </div>
        </div>
        `
    },

    "c3-l13": {
        title: "Liên kết Hydrogen & Van der Waals",
        chapterInfo: "Chương 3 - Bài 13",
        noidung: `
        <div class="prose dark:prose-invert max-w-none font-light">
            <div class="p-5 bg-cyan-50 dark:bg-cyan-900/20 rounded-xl border border-cyan-100 dark:border-cyan-800 mb-6">
                <h3 class="text-xl font-bold text-cyan-700 dark:text-cyan-300 mb-3">1. Tương tác yếu liên phân tử</h3>
                <p>• <strong>Liên kết Hydrogen:</strong> Lực hút tĩnh điện yếu giữa H linh động (gắn với F, O, N) và cặp e tự do của F, O, N phân tử khác. Làm nước sôi cao bất thường.</p>
                <img src="./images/hinh-13-3.png" alt="Nước đá" class="w-full max-w-sm mx-auto rounded-lg shadow-md my-4 object-contain">
                <p>• <strong>Van der Waals:</strong> Tương tác lưỡng cực yếu. Kích thước phân tử càng lớn thì lực này càng mạnh.</p>
            </div>
        </div>
        `
    },
    
    "c3-l14": { title: "Ôn tập Chương 3", chapterInfo: "Chương 3 - Bài 14", noidung: `<div class="text-center py-10"><p>Ôn tập ranh giới độ âm điện và viết cấu tạo Lewis.</p></div>` },

    "c4-l15": {
        title: "Phản ứng Oxi hóa - Khử",
        chapterInfo: "Chương 4 - Bài 15",
        noidung: `
        <div class="prose dark:prose-invert max-w-none font-light">
            <div class="p-5 bg-rose-50 dark:bg-rose-900/20 rounded-xl border border-rose-100 dark:border-rose-800 mb-6">
                <h3 class="text-xl font-bold text-rose-700 dark:text-rose-300 mb-3">1. Bản chất sự chuyển E</h3>
                <p>• <strong>Chất Khử:</strong> Nhường electron (Số oxi hóa Tăng).</p>
                <p>• <strong>Chất Oxi hóa:</strong> Nhận electron (Số oxi hóa Giảm).</p>
                <img src="./images/hinh-15-1.png" alt="Đèn xì" class="w-full max-w-sm mx-auto rounded-lg shadow-md my-4 object-contain">
            </div>

            <div class="p-5 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800 mb-6">
                <h3 class="text-xl font-bold text-emerald-700 dark:text-emerald-400 mb-3">🎯 KẾT LUẬN BẢN CHẤT</h3>
                <p>Câu thần chú: <strong>"Khử Cho - O Nhận"</strong>. Quá trình thì luôn gọi tên ngược lại (Chất khử tham gia Quá trình oxi hóa).</p>
            </div>
        </div>
        `
    },
    
    "c4-l16": { title: "Ôn tập Chương 4", chapterInfo: "Chương 4 - Bài 16", noidung: `<div class="text-center py-10"><p>Luyện tập Thăng bằng electron.</p></div>` },

    "c5-l17": {
        title: "Biến thiên Enthalpy",
        chapterInfo: "Chương 5 - Bài 17",
        noidung: `
        <div class="prose dark:prose-invert max-w-none font-light">
            <div class="p-5 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-100 dark:border-amber-800 mb-6">
                <h3 class="text-xl font-bold text-amber-700 dark:text-amber-300 mb-3">1. Tỏa và Thu nhiệt</h3>
                <p>• <strong>Tỏa nhiệt (ΔrH < 0):</strong> Phản ứng giải phóng năng lượng.</p>
                <p>• <strong>Thu nhiệt (ΔrH > 0):</strong> Phản ứng hấp thụ năng lượng.</p>
                <img src="./images/hinh-17-2.png" alt="Nhiệt lượng kế" class="w-full max-w-sm mx-auto rounded-lg shadow-md my-4 object-contain">
            </div>

            <div class="p-5 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800 mb-6">
                <h3 class="text-xl font-bold text-emerald-700 dark:text-emerald-400 mb-3">🎯 KẾT LUẬN BẢN CHẤT</h3>
                <p>Tính ΔrH° qua Năng lượng liên kết = Tổng E_b (Chất đầu đứt ra) - Tổng E_b (Sản phẩm tạo thành).</p>
            </div>
        </div>
        `
    },
    
    "c5-l18": { title: "Ôn tập Chương 5", chapterInfo: "Chương 5 - Bài 18", noidung: `<div class="text-center py-10"><p>Bài tập tính ΔrH°.</p></div>` },

    "c6-l19": {
        title: "Tốc độ phản ứng",
        chapterInfo: "Chương 6 - Bài 19",
        noidung: `
        <div class="prose dark:prose-invert max-w-none font-light">
            <div class="p-5 bg-cyan-50 dark:bg-cyan-900/20 rounded-xl border border-cyan-100 dark:border-cyan-800 mb-6">
                <h3 class="text-xl font-bold text-cyan-700 dark:text-cyan-300 mb-3">1. Các yếu tố ảnh hưởng</h3>
                <p>Nồng độ, Áp suất, Diện tích bề mặt, Nhiệt độ và Chất xúc tác.</p>
                <img src="./images/hinh-19-5.png" alt="Năng lượng hoạt hóa" class="w-full max-w-md mx-auto rounded-lg shadow-md my-4 object-contain">
            </div>

            <div class="p-5 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800 mb-6">
                <h3 class="text-xl font-bold text-emerald-700 dark:text-emerald-400 mb-3">🎯 KẾT LUẬN BẢN CHẤT</h3>
                <p>4 yếu tố đầu làm tăng <strong>số lượng va chạm hiệu quả</strong>. Chất xúc tác thì làm <strong>giảm Năng lượng hoạt hóa</strong>, giúp phản ứng đi đường tắt dễ dàng hơn.</p>
            </div>
        </div>
        `
    },
    
    "c6-l20": { title: "Ôn tập Chương 6", chapterInfo: "Chương 6 - Bài 20", noidung: `<div class="text-center py-10"><p>Bài tập hệ số nhiệt độ Van't Hoff.</p></div>` },

    "c7-l21": {
        title: "Nhóm Halogen",
        chapterInfo: "Chương 7 - Bài 21",
        noidung: `
        <div class="prose dark:prose-invert max-w-none font-light">
            <div class="p-5 bg-fuchsia-50 dark:bg-fuchsia-900/20 rounded-xl border border-fuchsia-100 dark:border-fuchsia-800 mb-6">
                <h3 class="text-xl font-bold text-fuchsia-700 dark:text-fuchsia-300 mb-3">Quy luật F, Cl, Br, I</h3>
                <p>Từ Fluorine đến Iodine: Tính Oxi hóa giảm dần, Nhiệt độ sôi tăng dần, màu sắc đậm dần.</p>
                <img src="./images/hinh-21-4.png" alt="Tẩy màu" class="w-full max-w-sm mx-auto rounded-lg shadow-md my-4 object-contain">
            </div>

            <div class="p-5 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800 mb-6">
                <h3 class="text-xl font-bold text-emerald-700 dark:text-emerald-400 mb-3">🎯 KẾT LUẬN BẢN CHẤT</h3>
                <p>Khí Cl₂ khô không có tính tẩy màu. Sự tẩy màu là do Cl₂ ẩm gặp nước sinh ra <strong>Hypochlorous acid (HClO)</strong> có tính oxi hóa mạnh.</p>
            </div>
        </div>
        `
    },

    "c7-l22": {
        title: "Hydrogen Halide & Muối Halide",
        chapterInfo: "Chương 7 - Bài 22",
        noidung: `
        <div class="prose dark:prose-invert max-w-none font-light">
            <div class="p-5 bg-fuchsia-50 dark:bg-fuchsia-900/20 rounded-xl border border-fuchsia-100 dark:border-fuchsia-800 mb-6">
                <h3 class="text-xl font-bold text-fuchsia-700 dark:text-fuchsia-300 mb-3">HX và Ion Halide</h3>
                <p>• <strong>Nhiệt độ sôi:</strong> HF cao vọt (do l/k hydrogen), từ HCl &rarr; HI tăng dần (do vdW).</p>
                <p>• <strong>Nhận biết muối:</strong> Dùng dung dịch AgNO₃. AgCl (trắng), AgBr (vàng nhạt), AgI (vàng đậm).</p>
            </div>
        </div>
        `
    },
    
    "c7-l23": { title: "Ôn tập Chương 7", chapterInfo: "Chương 7 - Bài 23", noidung: `<div class="text-center py-10"><p>Bài tập tổng hợp Nhóm Halogen.</p></div>` }
};
