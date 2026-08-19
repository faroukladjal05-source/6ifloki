var prods = [];

prods.push(
    {
        id: 1,
        name: 'بيجامة أولاد "دببة"',
        price: 145000,
        oldPrice: 170000,
        cat: "ملابس اطفال",
        subcat: "أولاد",
        bestSeller: true,
        material: "قطن 100%",
        sizes: ["3 أشهر", "6 أشهر", "9 أشهر"],
        colors: [
            { name: "اللون 1", img: "https://i.ibb.co/0jN3854f/file-000000006e488243b41d3b5d37b906bb.png" },
            { name: "اللون 2", img: "https://i.ibb.co/RT9bxFmX/1786616335084.png" }
        ]
    },
    {
        id: 2,
        name: 'بيجامة بنات "قلوب"',
        price: 145000,
        oldPrice: 170000,
        cat: "ملابس اطفال",
        subcat: "بنات",
        bestSeller: true,
        material: "قطن 100%",
        sizes: ["3 أشهر", "6 أشهر", "9 أشهر"],
        colors: [
            { name: "أبيض", img: "https://i.ibb.co/mrtnfnkz/1786616517347.png" },
            { name: "أصفر فاتح", img: "https://i.ibb.co/kggz6bsw/1786616766193.png" }
        ]
    },
    {
        id: 3,
        name: "بيجامة بنات",
        price: 220000,
        cat: "ملابس اطفال",
        subcat: "بنات",
        bestSeller: true,
        material: "قطن 100%",
        sizes: ["سنة ونص", "سنتين", "3 سنوات", "4 سنوات", "5 سنوات", "6 سنوات"],
        colors: [
            { name: "اللون الأساسي", img: "https://i.ibb.co/S7D6nHyG/1786616870323.png" }
        ]
    },
    {
        id: 4,
        name: 'بيجامة أولاد "دببة"',
        price: 220000,
        cat: "ملابس اطفال",
        subcat: "أولاد",
        bestSeller: true,
        material: "قطن 100%",
        sizes: ["سنة ونص", "سنتين", "3 سنوات", "4 سنوات", "5 سنوات", "6 سنوات"],
        colors: [
            { name: "اللون 1", img: "https://i.ibb.co/23tTMNNY/1786617286866.png" },
            { name: "اللون 2", img: "https://i.ibb.co/TBq0d52v/1786618044748.png" }
        ]
    },
    {
        id: 5,
        name: 'بيجامة بنات "قطط"',
        price: 220000,
        cat: "ملابس اطفال",
        subcat: "بنات",
        bestSeller: true,
        material: "قطن 100%",
        sizes: ["سنة ونص", "سنتين", "3 سنوات", "4 سنوات", "5 سنوات", "6 سنوات"],
        colors: [
            { name: "اللون الأساسي", img: "https://i.ibb.co/CKhDH8D7/1786617413259.png" }
        ]
    },
    {
        id: 6,
        name: 'سالوبيت "ديناصور" (طقم 2 قطع)',
        price: 145000,
        cat: "ڨرونيار",
        material: "قطن 100%",
        sizes: ["مولود جديد"],
        colors: [
            { name: "اللون الأساسي", img: "https://i.ibb.co/twkNV29H/1786697689066.png" }
        ]
    },
    {
        id: 7,
        name: 'ڨرونيار "قطة" (طقم 3 قطع)',
        price: 135000,
        cat: "ڨرونيار",
        material: "قطن 100%",
        sizes: ["0 أشهر", "3 أشهر", "6 أشهر", "9 أشهر"],
        colors: [
            { name: "اللون الأساسي", img: "https://i.ibb.co/Sww7hZ6H/1786697966943.png" }
        ]
    },
    {
        id: 8,
        name: 'ڨرونيار "باندا" (طقم 2 قطع)',
        price: 85000,
        cat: "ڨرونيار",
        material: "قطن 100%",
        sizes: ["مولود جديد"],
        colors: [
            { name: "اللون الأساسي", img: "https://i.ibb.co/20N3Qk0b/file-00000000d2e08211ae32ac2a25c27978.png" }
        ]
    },
    {
        id: 9,
        name: 'ڨرونيار "النجمة النائمة" (طقم 3 قطع)',
        price: 135000,
        cat: "ڨرونيار",
        material: "قطن 100%",
        sizes: ["مولود جديد"],
        colors: [
            { name: "اللون الأساسي", img: "https://i.ibb.co/NhXSKvx/file-000000001a3881f4921a8d4df68b7451.png" }
        ]
    },
    {
        id: 10,
        name: 'ڨرونيار سالوبيت "دب"',
        price: 120000,
        cat: "ڨرونيار",
        material: "قطن 100%",
        sizes: ["مولود جديد"],
        colors: [
            { name: "اللون الأساسي", img: "https://i.ibb.co/Y4kRmRRz/file-000000009b2081f48666cb1c2de2fcf2.png" }
        ]
    },
    {
        id: 11,
        name: 'ڨرونيار "أرنب"',
        price: 75000,
        cat: "ڨرونيار",
        material: "قطن 100%",
        sizes: ["0 أشهر", "3 أشهر", "6 أشهر", "9 أشهر"],
        colors: [
            { name: "اللون الأساسي", img: "https://i.ibb.co/nqWpRNww/file-00000000bb4081f4bb5860905dbc9b40.png" }
        ]
    },
    {
        id: 12,
        name: 'ڨرونيار "دب" (طقم 2 قطع)',
        price: 60000,
        cat: "ڨرونيار",
        material: "قطن 100%",
        sizes: ["مولود جديد"],
        colors: [
            { name: "اللون الأساسي", img: "https://i.ibb.co/q3wqRhPs/file-00000000f6548246a5243d7f5c47b2dc.png" }
        ]
    },
    {
        id: 13,
        name: 'ڨرونيار "قطة"',
        price: 110000,
        cat: "ڨرونيار",
        material: "قطن 100%",
        sizes: ["مولود جديد"],
        colors: [
            { name: "اللون الأساسي", img: "https://i.ibb.co/S42GdJJP/file-000000009ed881f4aaf08ca661de8aed.png" }
        ]
    },
);
