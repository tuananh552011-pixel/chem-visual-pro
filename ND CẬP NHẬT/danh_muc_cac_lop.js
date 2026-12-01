// ==========================================
// File: ND CẬP NHẬT/danh_muc_cac_lop.js
// Mục đích: Quản lý danh mục lớp và bài học (Không chứa nội dung chi tiết)
// ==========================================

const chemistry10Data = [
    {
        chapter: 0,
        title: "Mở đầu",
        lessons: [{ id: "c0-l0", name: "Nhập môn Hóa học 10" }],
        icon: "fa-door-open",
        color: "from-gray-400 to-gray-600"
    },
    {
        chapter: 1,
        title: "Chương 1: Cấu tạo nguyên tử",
        lessons: [
            { id: "c1-l1", name: "Bài 1: Thành phần của nguyên tử" },
            { id: "c1-l2", name: "Bài 2: Nguyên tố hóa học" },
            { id: "c1-l3", name: "Bài 3: Cấu trúc vỏ electron nguyên tử" },
            { id: "c1-l4", name: "Bài 4: Ôn tập Chương 1" }
        ],
        icon: "fa-atom",
        color: "from-blue-500 to-blue-700"
    },
    {
        chapter: 2,
        title: "Chương 2: Bảng tuần hoàn",
        lessons: [
            { id: "c2-l5", name: "Bài 5: Cấu tạo bảng tuần hoàn" },
            { id: "c2-l6", name: "Bài 6: Sự biến đổi tính chất" },
            { id: "c2-l7", name: "Bài 7: Biến đổi thành phần & Oxide" },
            { id: "c2-l8", name: "Bài 8: Định luật tuần hoàn" },
            { id: "c2-l9", name: "Bài 9: Ôn tập Chương 2" }
        ],
        icon: "fa-table-cells",
        color: "from-emerald-500 to-emerald-700"
    },
    {
        chapter: 3,
        title: "Chương 3: Liên kết hóa học",
        lessons: [
            { id: "c3-l10", name: "Bài 10: Quy tắc Octet" },
            { id: "c3-l11", name: "Bài 11: Liên kết Ion" },
            { id: "c3-l12", name: "Bài 12: Liên kết Cộng hóa trị" },
            { id: "c3-l13", name: "Bài 13: Liên kết Hydrogen & Van der Waals" },
            { id: "c3-l14", name: "Bài 14: Ôn tập Chương 3" }
        ],
        icon: "fa-link",
        color: "from-purple-500 to-purple-700"
    },
    {
        chapter: 4,
        title: "Chương 4: Phản ứng Oxi hóa - Khử",
        lessons: [
            { id: "c4-l15", name: "Bài 15: Phản ứng Oxi hóa - Khử" },
            { id: "c4-l16", name: "Bài 16: Ôn tập Chương 4" }
        ],
        icon: "fa-bolt",
        color: "from-rose-500 to-rose-700"
    },
    {
        chapter: 5,
        title: "Chương 5: Năng lượng hóa học",
        lessons: [
            { id: "c5-l17", name: "Bài 17: Biến thiên Enthalpy" },
            { id: "c5-l18", name: "Bài 18: Ôn tập Chương 5" }
        ],
        icon: "fa-fire",
        color: "from-amber-500 to-amber-700"
    },
    {
        chapter: 6,
        title: "Chương 6: Tốc độ phản ứng",
        lessons: [
            { id: "c6-l19", name: "Bài 19: Tốc độ phản ứng" },
            { id: "c6-l20", name: "Bài 20: Ôn tập Chương 6" }
        ],
        icon: "fa-stopwatch",
        color: "from-cyan-500 to-cyan-700"
    },
    {
        chapter: 7,
        title: "Chương 7: Nhóm Halogen",
        lessons: [
            { id: "c7-l21", name: "Bài 21: Nhóm Halogen" },
            { id: "c7-l22", name: "Bài 22: Hydrogen Halide & Muối Halide" },
            { id: "c7-l23", name: "Bài 23: Ôn tập Chương 7" }
        ],
        icon: "fa-vial-virus",
        color: "from-fuchsia-500 to-fuchsia-700"
    }
];

const gradeDataMap = {
    'Lớp 6': [], 
    'Lớp 7': [], 
    'Lớp 8': [], 
    'Lớp 9': [], 
    'Lớp 10': chemistry10Data,
    'Lớp 11': [], 
    'Lớp 12': []
};
