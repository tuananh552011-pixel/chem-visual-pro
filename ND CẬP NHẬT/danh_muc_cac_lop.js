const chemistry10Data = [
    {
        chapter: 0, title: "Mở đầu", icon: "fa-door-open", color: "from-gray-400 to-gray-600",
        lessons: [{ id: "c0-l0", name: "Nhập môn Hóa học 10" }]
    },
    {
        chapter: 1, title: "Chương 1: Cấu tạo nguyên tử", icon: "fa-atom", color: "from-blue-500 to-blue-700",
        lessons: [
            { id: "c1-l1", name: "Bài 1: Thành phần của nguyên tử" },
            { id: "c1-l2", name: "Bài 2: Nguyên tố hóa học" },
            { id: "c1-l3", name: "Bài 3: Cấu trúc vỏ electron nguyên tử" }
        ]
    },
    {
        chapter: 2, title: "Chương 2: Bảng tuần hoàn", icon: "fa-table-cells", color: "from-emerald-500 to-emerald-700",
        lessons: [
            { id: "c2-l5", name: "Bài 5: Cấu tạo bảng tuần hoàn" },
            { id: "c2-l67", name: "Bài 6 & 7: Sự biến đổi tuần hoàn (Tích hợp)" }
        ]
    },
    {
        chapter: 3, title: "Chương 3: Liên kết hóa học", icon: "fa-link", color: "from-purple-500 to-purple-700",
        lessons: [
            { id: "c3-l10", name: "Bài 10: Quy tắc Octet" },
            { id: "c3-l11", name: "Bài 11: Liên kết Ion" },
            { id: "c3-l12", name: "Bài 12: Liên kết Cộng hóa trị" },
            { id: "c3-l13", name: "Bài 13: Liên kết Hydrogen & Van der Waals" }
        ]
    },
    {
        chapter: 4, title: "Chương 4: Phản ứng Oxi hóa - Khử", icon: "fa-bolt", color: "from-rose-500 to-rose-700",
        lessons: [{ id: "c4-l15", name: "Bài 15: Phản ứng Oxi hóa - Khử" }]
    },
    {
        chapter: 5, title: "Chương 5: Năng lượng hóa học", icon: "fa-fire", color: "from-amber-500 to-amber-700",
        lessons: [{ id: "c5-l17", name: "Bài 17: Biến thiên Enthalpy" }]
    },
    {
        chapter: 6, title: "Chương 6: Tốc độ phản ứng", icon: "fa-stopwatch", color: "from-cyan-500 to-cyan-700",
        lessons: [{ id: "c6-l19", name: "Bài 19: Tốc độ phản ứng" }]
    },
    {
        chapter: 7, title: "Chương 7: Nhóm Halogen", icon: "fa-vial-virus", color: "from-fuchsia-500 to-fuchsia-700",
        lessons: [
            { id: "c7-l21", name: "Bài 21: Nhóm Halogen" },
            { id: "c7-l22", name: "Bài 22: Hydrogen Halide & Muối Halide" }
        ]
    }
];

const gradeDataMap = {
    'Lớp 6': [], 'Lớp 7': [], 'Lớp 8': [], 'Lớp 9': [], 
    'Lớp 10': chemistry10Data, 
    'Lớp 11': [], 'Lớp 12': []
};
