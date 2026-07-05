/**
 * Standalone Client App Engine for Learning to make website with OsamaZero
 * Handles state, tracking, login/signup and mock project upload.
 */

// Courses data preloaded
const elzeroCourses = [
  {
    "id": "html-css-2021",
    "title": "كورس تصميم المواقع كامل HTML & CSS (إصدار 2021)",
    "description": "البداية الاحترافية في عالم تطوير الويب. ستتعلم لغات هيكلة وتنسيق صفحات الإنترنت من الصفر تمامًا ووفقًا لأحدث المعايير العالمية.",
    "category": "Front-End",
    "year": "2021",
    "duration": "24 ساعة",
    "playlistId": "PLDoPjvoNmBAw_t_XWUFbBX-yLmaf_F0_f",
    "lessons": [
      {
        "id": "html-css-2021-L1",
        "courseId": "html-css-2021",
        "title": "الحلقة 1 - المقدمة وتجهيز بيئة العمل والملفات",
        "duration": "14 دقائق",
        "order": 1,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L2",
        "courseId": "html-css-2021",
        "title": "الحلقة 2 - المقدمة وتجهيز بيئة العمل والملفات",
        "duration": "15 دقائق",
        "order": 2,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L3",
        "courseId": "html-css-2021",
        "title": "الحلقة 3 - المقدمة وتجهيز بيئة العمل والملفات",
        "duration": "10 دقائق",
        "order": 3,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L4",
        "courseId": "html-css-2021",
        "title": "الحلقة 4 - المقدمة وتجهيز بيئة العمل والملفات",
        "duration": "8 دقائق",
        "order": 4,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L5",
        "courseId": "html-css-2021",
        "title": "الحلقة 5 - لغة HTML - العناصر الأساسية والنصوص والروابط والصور",
        "duration": "13 دقائق",
        "order": 5,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L6",
        "courseId": "html-css-2021",
        "title": "الحلقة 6 - لغة HTML - العناصر الأساسية والنصوص والروابط والصور",
        "duration": "10 دقائق",
        "order": 6,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L7",
        "courseId": "html-css-2021",
        "title": "الحلقة 7 - لغة HTML - العناصر الأساسية والنصوص والروابط والصور",
        "duration": "10 دقائق",
        "order": 7,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L8",
        "courseId": "html-css-2021",
        "title": "الحلقة 8 - لغة HTML - العناصر الأساسية والنصوص والروابط والصور",
        "duration": "15 دقائق",
        "order": 8,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L9",
        "courseId": "html-css-2021",
        "title": "الحلقة 9 - لغة HTML - العناصر الأساسية والنصوص والروابط والصور",
        "duration": "12 دقائق",
        "order": 9,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L10",
        "courseId": "html-css-2021",
        "title": "الحلقة 10 - لغة HTML - العناصر الأساسية والنصوص والروابط والصور",
        "duration": "12 دقائق",
        "order": 10,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L11",
        "courseId": "html-css-2021",
        "title": "الحلقة 11 - لغة HTML - العناصر الأساسية والنصوص والروابط والصور",
        "duration": "12 دقائق",
        "order": 11,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L12",
        "courseId": "html-css-2021",
        "title": "الحلقة 12 - لغة HTML - العناصر الأساسية والنصوص والروابط والصور",
        "duration": "12 دقائق",
        "order": 12,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L13",
        "courseId": "html-css-2021",
        "title": "الحلقة 13 - لغة HTML - العناصر الأساسية والنصوص والروابط والصور",
        "duration": "11 دقائق",
        "order": 13,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L14",
        "courseId": "html-css-2021",
        "title": "الحلقة 14 - لغة HTML - الجداول والقوائم والنماذج وحقول الإدخال",
        "duration": "8 دقائق",
        "order": 14,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L15",
        "courseId": "html-css-2021",
        "title": "الحلقة 15 - لغة HTML - الجداول والقوائم والنماذج وحقول الإدخال",
        "duration": "10 دقائق",
        "order": 15,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L16",
        "courseId": "html-css-2021",
        "title": "الحلقة 16 - لغة HTML - الجداول والقوائم والنماذج وحقول الإدخال",
        "duration": "13 دقائق",
        "order": 16,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L17",
        "courseId": "html-css-2021",
        "title": "الحلقة 17 - لغة HTML - الجداول والقوائم والنماذج وحقول الإدخال",
        "duration": "10 دقائق",
        "order": 17,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L18",
        "courseId": "html-css-2021",
        "title": "الحلقة 18 - لغة HTML - الجداول والقوائم والنماذج وحقول الإدخال",
        "duration": "12 دقائق",
        "order": 18,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L19",
        "courseId": "html-css-2021",
        "title": "الحلقة 19 - لغة HTML - الجداول والقوائم والنماذج وحقول الإدخال",
        "duration": "11 دقائق",
        "order": 19,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L20",
        "courseId": "html-css-2021",
        "title": "الحلقة 20 - لغة HTML - الجداول والقوائم والنماذج وحقول الإدخال",
        "duration": "12 دقائق",
        "order": 20,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L21",
        "courseId": "html-css-2021",
        "title": "الحلقة 21 - لغة HTML - الجداول والقوائم والنماذج وحقول الإدخال",
        "duration": "11 دقائق",
        "order": 21,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L22",
        "courseId": "html-css-2021",
        "title": "الحلقة 22 - لغة HTML5 - العناصر الدلالية والوسائط المتعددة والروابط",
        "duration": "10 دقائق",
        "order": 22,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L23",
        "courseId": "html-css-2021",
        "title": "الحلقة 23 - لغة HTML5 - العناصر الدلالية والوسائط المتعددة والروابط",
        "duration": "15 دقائق",
        "order": 23,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L24",
        "courseId": "html-css-2021",
        "title": "الحلقة 24 - لغة HTML5 - العناصر الدلالية والوسائط المتعددة والروابط",
        "duration": "13 دقائق",
        "order": 24,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L25",
        "courseId": "html-css-2021",
        "title": "الحلقة 25 - لغة HTML5 - العناصر الدلالية والوسائط المتعددة والروابط",
        "duration": "11 دقائق",
        "order": 25,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L26",
        "courseId": "html-css-2021",
        "title": "الحلقة 26 - لغة HTML5 - العناصر الدلالية والوسائط المتعددة والروابط",
        "duration": "15 دقائق",
        "order": 26,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L27",
        "courseId": "html-css-2021",
        "title": "الحلقة 27 - لغة CSS - المقدمة والمحددات والتنسيقات الأساسية والخلفيات والألوان",
        "duration": "12 دقائق",
        "order": 27,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L28",
        "courseId": "html-css-2021",
        "title": "الحلقة 28 - لغة CSS - المقدمة والمحددات والتنسيقات الأساسية والخلفيات والألوان",
        "duration": "14 دقائق",
        "order": 28,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L29",
        "courseId": "html-css-2021",
        "title": "الحلقة 29 - لغة CSS - المقدمة والمحددات والتنسيقات الأساسية والخلفيات والألوان",
        "duration": "12 دقائق",
        "order": 29,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L30",
        "courseId": "html-css-2021",
        "title": "الحلقة 30 - لغة CSS - المقدمة والمحددات والتنسيقات الأساسية والخلفيات والألوان",
        "duration": "8 دقائق",
        "order": 30,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L31",
        "courseId": "html-css-2021",
        "title": "الحلقة 31 - لغة CSS - المقدمة والمحددات والتنسيقات الأساسية والخلفيات والألوان",
        "duration": "11 دقائق",
        "order": 31,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L32",
        "courseId": "html-css-2021",
        "title": "الحلقة 32 - لغة CSS - المقدمة والمحددات والتنسيقات الأساسية والخلفيات والألوان",
        "duration": "11 دقائق",
        "order": 32,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L33",
        "courseId": "html-css-2021",
        "title": "الحلقة 33 - لغة CSS - المقدمة والمحددات والتنسيقات الأساسية والخلفيات والألوان",
        "duration": "15 دقائق",
        "order": 33,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L34",
        "courseId": "html-css-2021",
        "title": "الحلقة 34 - لغة CSS - المقدمة والمحددات والتنسيقات الأساسية والخلفيات والألوان",
        "duration": "9 دقائق",
        "order": 34,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L35",
        "courseId": "html-css-2021",
        "title": "الحلقة 35 - لغة CSS - المقدمة والمحددات والتنسيقات الأساسية والخلفيات والألوان",
        "duration": "10 دقائق",
        "order": 35,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L36",
        "courseId": "html-css-2021",
        "title": "الحلقة 36 - لغة CSS - المقدمة والمحددات والتنسيقات الأساسية والخلفيات والألوان",
        "duration": "8 دقائق",
        "order": 36,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L37",
        "courseId": "html-css-2021",
        "title": "الحلقة 37 - لغة CSS - نموذج الصندوق وهيكل المساحات والتموضع والطفو",
        "duration": "13 دقائق",
        "order": 37,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L38",
        "courseId": "html-css-2021",
        "title": "الحلقة 38 - لغة CSS - نموذج الصندوق وهيكل المساحات والتموضع والطفو",
        "duration": "15 دقائق",
        "order": 38,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L39",
        "courseId": "html-css-2021",
        "title": "الحلقة 39 - لغة CSS - نموذج الصندوق وهيكل المساحات والتموضع والطفو",
        "duration": "11 دقائق",
        "order": 39,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L40",
        "courseId": "html-css-2021",
        "title": "الحلقة 40 - لغة CSS - نموذج الصندوق وهيكل المساحات والتموضع والطفو",
        "duration": "14 دقائق",
        "order": 40,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L41",
        "courseId": "html-css-2021",
        "title": "الحلقة 41 - لغة CSS - نموذج الصندوق وهيكل المساحات والتموضع والطفو",
        "duration": "12 دقائق",
        "order": 41,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L42",
        "courseId": "html-css-2021",
        "title": "الحلقة 42 - لغة CSS - نموذج الصندوق وهيكل المساحات والتموضع والطفو",
        "duration": "15 دقائق",
        "order": 42,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L43",
        "courseId": "html-css-2021",
        "title": "الحلقة 43 - لغة CSS - نموذج الصندوق وهيكل المساحات والتموضع والطفو",
        "duration": "11 دقائق",
        "order": 43,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L44",
        "courseId": "html-css-2021",
        "title": "الحلقة 44 - لغة CSS - نموذج الصندوق وهيكل المساحات والتموضع والطفو",
        "duration": "13 دقائق",
        "order": 44,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L45",
        "courseId": "html-css-2021",
        "title": "الحلقة 45 - لغة CSS - نموذج الصندوق وهيكل المساحات والتموضع والطفو",
        "duration": "9 دقائق",
        "order": 45,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L46",
        "courseId": "html-css-2021",
        "title": "الحلقة 46 - لغة CSS - التنسيقات المتقدمة والخطوط والحواف والمخططات",
        "duration": "8 دقائق",
        "order": 46,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L47",
        "courseId": "html-css-2021",
        "title": "الحلقة 47 - لغة CSS - التنسيقات المتقدمة والخطوط والحواف والمخططات",
        "duration": "9 دقائق",
        "order": 47,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L48",
        "courseId": "html-css-2021",
        "title": "الحلقة 48 - لغة CSS - التنسيقات المتقدمة والخطوط والحواف والمخططات",
        "duration": "9 دقائق",
        "order": 48,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L49",
        "courseId": "html-css-2021",
        "title": "الحلقة 49 - لغة CSS - التنسيقات المتقدمة والخطوط والحواف والمخططات",
        "duration": "15 دقائق",
        "order": 49,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L50",
        "courseId": "html-css-2021",
        "title": "الحلقة 50 - لغة CSS - التنسيقات المتقدمة والخطوط والحواف والمخططات",
        "duration": "15 دقائق",
        "order": 50,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L51",
        "courseId": "html-css-2021",
        "title": "الحلقة 51 - لغة CSS - التنسيقات المتقدمة والخطوط والحواف والمخططات",
        "duration": "12 دقائق",
        "order": 51,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L52",
        "courseId": "html-css-2021",
        "title": "الحلقة 52 - لغة CSS - التنسيقات المتقدمة والخطوط والحواف والمخططات",
        "duration": "10 دقائق",
        "order": 52,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L53",
        "courseId": "html-css-2021",
        "title": "الحلقة 53 - لغة CSS - التنسيقات المتقدمة والخطوط والحواف والمخططات",
        "duration": "11 دقائق",
        "order": 53,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L54",
        "courseId": "html-css-2021",
        "title": "الحلقة 54 - لغة CSS - التنسيقات المتقدمة والخطوط والحواف والمخططات",
        "duration": "14 دقائق",
        "order": 54,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L55",
        "courseId": "html-css-2021",
        "title": "الحلقة 55 - لغة CSS - التنسيقات المتقدمة والخطوط والحواف والمخططات",
        "duration": "15 دقائق",
        "order": 55,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L56",
        "courseId": "html-css-2021",
        "title": "الحلقة 56 - لغة CSS - التنسيقات المتقدمة والخطوط والحواف والمخططات",
        "duration": "11 دقائق",
        "order": 56,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L57",
        "courseId": "html-css-2021",
        "title": "الحلقة 57 - لغة CSS - التجاوب وتخطيط الصفحات والـ Pseudo elements",
        "duration": "8 دقائق",
        "order": 57,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L58",
        "courseId": "html-css-2021",
        "title": "الحلقة 58 - لغة CSS - التجاوب وتخطيط الصفحات والـ Pseudo elements",
        "duration": "12 دقائق",
        "order": 58,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L59",
        "courseId": "html-css-2021",
        "title": "الحلقة 59 - لغة CSS - التجاوب وتخطيط الصفحات والـ Pseudo elements",
        "duration": "8 دقائق",
        "order": 59,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L60",
        "courseId": "html-css-2021",
        "title": "الحلقة 60 - لغة CSS - التجاوب وتخطيط الصفحات والـ Pseudo elements",
        "duration": "13 دقائق",
        "order": 60,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L61",
        "courseId": "html-css-2021",
        "title": "الحلقة 61 - لغة CSS - التجاوب وتخطيط الصفحات والـ Pseudo elements",
        "duration": "9 دقائق",
        "order": 61,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L62",
        "courseId": "html-css-2021",
        "title": "الحلقة 62 - لغة CSS - التجاوب وتخطيط الصفحات والـ Pseudo elements",
        "duration": "11 دقائق",
        "order": 62,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L63",
        "courseId": "html-css-2021",
        "title": "الحلقة 63 - لغة CSS - التجاوب وتخطيط الصفحات والـ Pseudo elements",
        "duration": "15 دقائق",
        "order": 63,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L64",
        "courseId": "html-css-2021",
        "title": "الحلقة 64 - لغة CSS - التجاوب وتخطيط الصفحات والـ Pseudo elements",
        "duration": "14 دقائق",
        "order": 64,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L65",
        "courseId": "html-css-2021",
        "title": "الحلقة 65 - لغة CSS - التجاوب وتخطيط الصفحات والـ Pseudo elements",
        "duration": "15 دقائق",
        "order": 65,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L66",
        "courseId": "html-css-2021",
        "title": "الحلقة 66 - لغة CSS3 - الانتقالات والتحويلات ثنائية وثلاثية الأبعاد والرسوم المتحركة",
        "duration": "9 دقائق",
        "order": 66,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L67",
        "courseId": "html-css-2021",
        "title": "الحلقة 67 - لغة CSS3 - الانتقالات والتحويلات ثنائية وثلاثية الأبعاد والرسوم المتحركة",
        "duration": "15 دقائق",
        "order": 67,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L68",
        "courseId": "html-css-2021",
        "title": "الحلقة 68 - لغة CSS3 - الانتقالات والتحويلات ثنائية وثلاثية الأبعاد والرسوم المتحركة",
        "duration": "9 دقائق",
        "order": 68,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L69",
        "courseId": "html-css-2021",
        "title": "الحلقة 69 - لغة CSS3 - الانتقالات والتحويلات ثنائية وثلاثية الأبعاد والرسوم المتحركة",
        "duration": "11 دقائق",
        "order": 69,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L70",
        "courseId": "html-css-2021",
        "title": "الحلقة 70 - لغة CSS3 - الانتقالات والتحويلات ثنائية وثلاثية الأبعاد والرسوم المتحركة",
        "duration": "11 دقائق",
        "order": 70,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L71",
        "courseId": "html-css-2021",
        "title": "الحلقة 71 - لغة CSS3 - الانتقالات والتحويلات ثنائية وثلاثية الأبعاد والرسوم المتحركة",
        "duration": "11 دقائق",
        "order": 71,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L72",
        "courseId": "html-css-2021",
        "title": "الحلقة 72 - لغة CSS3 - الانتقالات والتحويلات ثنائية وثلاثية الأبعاد والرسوم المتحركة",
        "duration": "14 دقائق",
        "order": 72,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L73",
        "courseId": "html-css-2021",
        "title": "الحلقة 73 - لغة CSS3 - الانتقالات والتحويلات ثنائية وثلاثية الأبعاد والرسوم المتحركة",
        "duration": "10 دقائق",
        "order": 73,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L74",
        "courseId": "html-css-2021",
        "title": "الحلقة 74 - لغة CSS3 - الانتقالات والتحويلات ثنائية وثلاثية الأبعاد والرسوم المتحركة",
        "duration": "12 دقائق",
        "order": 74,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L75",
        "courseId": "html-css-2021",
        "title": "الحلقة 75 - لغة CSS3 - الانتقالات والتحويلات ثنائية وثلاثية الأبعاد والرسوم المتحركة",
        "duration": "13 دقائق",
        "order": 75,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L76",
        "courseId": "html-css-2021",
        "title": "الحلقة 76 - لغة CSS3 - الانتقالات والتحويلات ثنائية وثلاثية الأبعاد والرسوم المتحركة",
        "duration": "10 دقائق",
        "order": 76,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L77",
        "courseId": "html-css-2021",
        "title": "الحلقة 77 - لغة CSS3 - الانتقالات والتحويلات ثنائية وثلاثية الأبعاد والرسوم المتحركة",
        "duration": "9 دقائق",
        "order": 77,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L78",
        "courseId": "html-css-2021",
        "title": "الحلقة 78 - لغة CSS3 - تقنية Flexbox وتجاوب الشاشات الحديث",
        "duration": "12 دقائق",
        "order": 78,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L79",
        "courseId": "html-css-2021",
        "title": "الحلقة 79 - لغة CSS3 - تقنية Flexbox وتجاوب الشاشات الحديث",
        "duration": "12 دقائق",
        "order": 79,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L80",
        "courseId": "html-css-2021",
        "title": "الحلقة 80 - لغة CSS3 - تقنية Flexbox وتجاوب الشاشات الحديث",
        "duration": "14 دقائق",
        "order": 80,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L81",
        "courseId": "html-css-2021",
        "title": "الحلقة 81 - لغة CSS3 - تقنية Flexbox وتجاوب الشاشات الحديث",
        "duration": "13 دقائق",
        "order": 81,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L82",
        "courseId": "html-css-2021",
        "title": "الحلقة 82 - لغة CSS3 - تقنية Flexbox وتجاوب الشاشات الحديث",
        "duration": "10 دقائق",
        "order": 82,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L83",
        "courseId": "html-css-2021",
        "title": "الحلقة 83 - لغة CSS3 - تقنية Flexbox وتجاوب الشاشات الحديث",
        "duration": "8 دقائق",
        "order": 83,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L84",
        "courseId": "html-css-2021",
        "title": "الحلقة 84 - لغة CSS3 - تقنية Flexbox وتجاوب الشاشات الحديث",
        "duration": "10 دقائق",
        "order": 84,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L85",
        "courseId": "html-css-2021",
        "title": "الحلقة 85 - لغة CSS3 - تقنية Flexbox وتجاوب الشاشات الحديث",
        "duration": "15 دقائق",
        "order": 85,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L86",
        "courseId": "html-css-2021",
        "title": "الحلقة 86 - لغة CSS3 - تقنية CSS Grid والتخطيط الشبكي المتقدم",
        "duration": "13 دقائق",
        "order": 86,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L87",
        "courseId": "html-css-2021",
        "title": "الحلقة 87 - لغة CSS3 - تقنية CSS Grid والتخطيط الشبكي المتقدم",
        "duration": "8 دقائق",
        "order": 87,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L88",
        "courseId": "html-css-2021",
        "title": "الحلقة 88 - لغة CSS3 - تقنية CSS Grid والتخطيط الشبكي المتقدم",
        "duration": "12 دقائق",
        "order": 88,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L89",
        "courseId": "html-css-2021",
        "title": "الحلقة 89 - لغة CSS3 - تقنية CSS Grid والتخطيط الشبكي المتقدم",
        "duration": "11 دقائق",
        "order": 89,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L90",
        "courseId": "html-css-2021",
        "title": "الحلقة 90 - لغة CSS3 - تقنية CSS Grid والتخطيط الشبكي المتقدم",
        "duration": "11 دقائق",
        "order": 90,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L91",
        "courseId": "html-css-2021",
        "title": "الحلقة 91 - لغة CSS3 - تقنية CSS Grid والتخطيط الشبكي المتقدم",
        "duration": "14 دقائق",
        "order": 91,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L92",
        "courseId": "html-css-2021",
        "title": "الحلقة 92 - لغة CSS3 - تقنية CSS Grid والتخطيط الشبكي المتقدم",
        "duration": "11 دقائق",
        "order": 92,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L93",
        "courseId": "html-css-2021",
        "title": "الحلقة 93 - لغة CSS3 - تقنية CSS Grid والتخطيط الشبكي المتقدم",
        "duration": "8 دقائق",
        "order": 93,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L94",
        "courseId": "html-css-2021",
        "title": "الحلقة 94 - لغة CSS3 - تقنية CSS Grid والتخطيط الشبكي المتقدم",
        "duration": "15 دقائق",
        "order": 94,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L95",
        "courseId": "html-css-2021",
        "title": "الحلقة 95 - لغة CSS3 - المتغيرات والـ Custom Properties وتطبيقات عملية",
        "duration": "12 دقائق",
        "order": 95,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L96",
        "courseId": "html-css-2021",
        "title": "الحلقة 96 - لغة CSS3 - المتغيرات والـ Custom Properties وتطبيقات عملية",
        "duration": "14 دقائق",
        "order": 96,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L97",
        "courseId": "html-css-2021",
        "title": "الحلقة 97 - لغة CSS3 - المتغيرات والـ Custom Properties وتطبيقات عملية",
        "duration": "15 دقائق",
        "order": 97,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L98",
        "courseId": "html-css-2021",
        "title": "الحلقة 98 - لغة CSS3 - المتغيرات والـ Custom Properties وتطبيقات عملية",
        "duration": "15 دقائق",
        "order": 98,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L99",
        "courseId": "html-css-2021",
        "title": "الحلقة 99 - لغة CSS3 - المتغيرات والـ Custom Properties وتطبيقات عملية",
        "duration": "13 دقائق",
        "order": 99,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L100",
        "courseId": "html-css-2021",
        "title": "الحلقة 100 - لغة CSS3 - المتغيرات والـ Custom Properties وتطبيقات عملية",
        "duration": "13 دقائق",
        "order": 100,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L101",
        "courseId": "html-css-2021",
        "title": "الحلقة 101 - لغة CSS3 - المتغيرات والـ Custom Properties وتطبيقات عملية",
        "duration": "8 دقائق",
        "order": 101,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L102",
        "courseId": "html-css-2021",
        "title": "الحلقة 102 - لغة CSS3 - المتغيرات والـ Custom Properties وتطبيقات عملية",
        "duration": "11 دقائق",
        "order": 102,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L103",
        "courseId": "html-css-2021",
        "title": "الحلقة 103 - لغة CSS3 - المتغيرات والـ Custom Properties وتطبيقات عملية",
        "duration": "12 دقائق",
        "order": 103,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L104",
        "courseId": "html-css-2021",
        "title": "الحلقة 104 - التطبيقات العملية الكبرى، تحسين الـ SEO، الأرشفة والرفع للموقع",
        "duration": "14 دقائق",
        "order": 104,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L105",
        "courseId": "html-css-2021",
        "title": "الحلقة 105 - التطبيقات العملية الكبرى، تحسين الـ SEO، الأرشفة والرفع للموقع",
        "duration": "11 دقائق",
        "order": 105,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L106",
        "courseId": "html-css-2021",
        "title": "الحلقة 106 - التطبيقات العملية الكبرى، تحسين الـ SEO، الأرشفة والرفع للموقع",
        "duration": "15 دقائق",
        "order": 106,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L107",
        "courseId": "html-css-2021",
        "title": "الحلقة 107 - التطبيقات العملية الكبرى، تحسين الـ SEO، الأرشفة والرفع للموقع",
        "duration": "10 دقائق",
        "order": 107,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L108",
        "courseId": "html-css-2021",
        "title": "الحلقة 108 - التطبيقات العملية الكبرى، تحسين الـ SEO، الأرشفة والرفع للموقع",
        "duration": "11 دقائق",
        "order": 108,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L109",
        "courseId": "html-css-2021",
        "title": "الحلقة 109 - التطبيقات العملية الكبرى، تحسين الـ SEO، الأرشفة والرفع للموقع",
        "duration": "14 دقائق",
        "order": 109,
        "videoId": ""
      },
      {
        "id": "html-css-2021-L110",
        "courseId": "html-css-2021",
        "title": "الحلقة 110 - التطبيقات العملية الكبرى، تحسين الـ SEO، الأرشفة والرفع للموقع",
        "duration": "11 دقائق",
        "order": 110,
        "videoId": ""
      }
    ]
  },
  {
    "id": "html-css-2022",
    "title": "كورس مسار الويب الحديث والتدريبات الاحترافية (إصدار 2022)",
    "description": "كورس تدريبي مكثف يعتمد على بناء مشاريع حقيقية متجاوبة وتطبيقات كاملة لإنشاء المواقع باستخدام الويب الحديث ومفاهيم Flexbox و CSS Grid.",
    "category": "Front-End",
    "year": "2022",
    "duration": "18 ساعة",
    "playlistId": "PLDoPjvoNmBAzjsz06gUtB_hLxSG9Pn9NL",
    "lessons": [
      {
        "id": "html-css-2022-L1",
        "courseId": "html-css-2022",
        "title": "الحلقة 1 - مقدمة الويب الحديث وبنية الملفات المتقدمة",
        "duration": "14 دقائق",
        "order": 1,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L2",
        "courseId": "html-css-2022",
        "title": "الحلقة 2 - مقدمة الويب الحديث وبنية الملفات المتقدمة",
        "duration": "10 دقائق",
        "order": 2,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L3",
        "courseId": "html-css-2022",
        "title": "الحلقة 3 - مقدمة الويب الحديث وبنية الملفات المتقدمة",
        "duration": "12 دقائق",
        "order": 3,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L4",
        "courseId": "html-css-2022",
        "title": "الحلقة 4 - مقدمة الويب الحديث وبنية الملفات المتقدمة",
        "duration": "8 دقائق",
        "order": 4,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L5",
        "courseId": "html-css-2022",
        "title": "الحلقة 5 - مقدمة الويب الحديث وبنية الملفات المتقدمة",
        "duration": "12 دقائق",
        "order": 5,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L6",
        "courseId": "html-css-2022",
        "title": "الحلقة 6 - مقدمة الويب الحديث وبنية الملفات المتقدمة",
        "duration": "9 دقائق",
        "order": 6,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L7",
        "courseId": "html-css-2022",
        "title": "الحلقة 7 - شرح تقنية Flexbox المتكاملة وبناء واجهات ممتدة",
        "duration": "12 دقائق",
        "order": 7,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L8",
        "courseId": "html-css-2022",
        "title": "الحلقة 8 - شرح تقنية Flexbox المتكاملة وبناء واجهات ممتدة",
        "duration": "8 دقائق",
        "order": 8,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L9",
        "courseId": "html-css-2022",
        "title": "الحلقة 9 - شرح تقنية Flexbox المتكاملة وبناء واجهات ممتدة",
        "duration": "11 دقائق",
        "order": 9,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L10",
        "courseId": "html-css-2022",
        "title": "الحلقة 10 - شرح تقنية Flexbox المتكاملة وبناء واجهات ممتدة",
        "duration": "12 دقائق",
        "order": 10,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L11",
        "courseId": "html-css-2022",
        "title": "الحلقة 11 - شرح تقنية Flexbox المتكاملة وبناء واجهات ممتدة",
        "duration": "9 دقائق",
        "order": 11,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L12",
        "courseId": "html-css-2022",
        "title": "الحلقة 12 - شرح تقنية Flexbox المتكاملة وبناء واجهات ممتدة",
        "duration": "13 دقائق",
        "order": 12,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L13",
        "courseId": "html-css-2022",
        "title": "الحلقة 13 - شرح تقنية Flexbox المتكاملة وبناء واجهات ممتدة",
        "duration": "8 دقائق",
        "order": 13,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L14",
        "courseId": "html-css-2022",
        "title": "الحلقة 14 - شرح تقنية Flexbox المتكاملة وبناء واجهات ممتدة",
        "duration": "14 دقائق",
        "order": 14,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L15",
        "courseId": "html-css-2022",
        "title": "الحلقة 15 - شرح تقنية Flexbox المتكاملة وبناء واجهات ممتدة",
        "duration": "15 دقائق",
        "order": 15,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L16",
        "courseId": "html-css-2022",
        "title": "الحلقة 16 - شرح تقنية CSS Grid المتكاملة وبناء المخططات الشبكية المتطورة",
        "duration": "11 دقائق",
        "order": 16,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L17",
        "courseId": "html-css-2022",
        "title": "الحلقة 17 - شرح تقنية CSS Grid المتكاملة وبناء المخططات الشبكية المتطورة",
        "duration": "12 دقائق",
        "order": 17,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L18",
        "courseId": "html-css-2022",
        "title": "الحلقة 18 - شرح تقنية CSS Grid المتكاملة وبناء المخططات الشبكية المتطورة",
        "duration": "11 دقائق",
        "order": 18,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L19",
        "courseId": "html-css-2022",
        "title": "الحلقة 19 - شرح تقنية CSS Grid المتكاملة وبناء المخططات الشبكية المتطورة",
        "duration": "8 دقائق",
        "order": 19,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L20",
        "courseId": "html-css-2022",
        "title": "الحلقة 20 - شرح تقنية CSS Grid المتكاملة وبناء المخططات الشبكية المتطورة",
        "duration": "14 دقائق",
        "order": 20,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L21",
        "courseId": "html-css-2022",
        "title": "الحلقة 21 - شرح تقنية CSS Grid المتكاملة وبناء المخططات الشبكية المتطورة",
        "duration": "15 دقائق",
        "order": 21,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L22",
        "courseId": "html-css-2022",
        "title": "الحلقة 22 - شرح تقنية CSS Grid المتكاملة وبناء المخططات الشبكية المتطورة",
        "duration": "13 دقائق",
        "order": 22,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L23",
        "courseId": "html-css-2022",
        "title": "الحلقة 23 - شرح تقنية CSS Grid المتكاملة وبناء المخططات الشبكية المتطورة",
        "duration": "9 دقائق",
        "order": 23,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L24",
        "courseId": "html-css-2022",
        "title": "الحلقة 24 - شرح تقنية CSS Grid المتكاملة وبناء المخططات الشبكية المتطورة",
        "duration": "10 دقائق",
        "order": 24,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L25",
        "courseId": "html-css-2022",
        "title": "الحلقة 25 - تصميم المواقع المتجاوبة وخصائص الـ Media Queries الاحترافية",
        "duration": "13 دقائق",
        "order": 25,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L26",
        "courseId": "html-css-2022",
        "title": "الحلقة 26 - تصميم المواقع المتجاوبة وخصائص الـ Media Queries الاحترافية",
        "duration": "14 دقائق",
        "order": 26,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L27",
        "courseId": "html-css-2022",
        "title": "الحلقة 27 - تصميم المواقع المتجاوبة وخصائص الـ Media Queries الاحترافية",
        "duration": "11 دقائق",
        "order": 27,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L28",
        "courseId": "html-css-2022",
        "title": "الحلقة 28 - تصميم المواقع المتجاوبة وخصائص الـ Media Queries الاحترافية",
        "duration": "8 دقائق",
        "order": 28,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L29",
        "courseId": "html-css-2022",
        "title": "الحلقة 29 - تصميم المواقع المتجاوبة وخصائص الـ Media Queries الاحترافية",
        "duration": "13 دقائق",
        "order": 29,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L30",
        "courseId": "html-css-2022",
        "title": "الحلقة 30 - تصميم المواقع المتجاوبة وخصائص الـ Media Queries الاحترافية",
        "duration": "14 دقائق",
        "order": 30,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L31",
        "courseId": "html-css-2022",
        "title": "الحلقة 31 - تصميم المواقع المتجاوبة وخصائص الـ Media Queries الاحترافية",
        "duration": "9 دقائق",
        "order": 31,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L32",
        "courseId": "html-css-2022",
        "title": "الحلقة 32 - تصميم المواقع المتجاوبة وخصائص الـ Media Queries الاحترافية",
        "duration": "11 دقائق",
        "order": 32,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L33",
        "courseId": "html-css-2022",
        "title": "الحلقة 33 - تصميم المواقع المتجاوبة وخصائص الـ Media Queries الاحترافية",
        "duration": "15 دقائق",
        "order": 33,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L34",
        "courseId": "html-css-2022",
        "title": "الحلقة 34 - تصميم المواقع المتجاوبة وخصائص الـ Media Queries الاحترافية",
        "duration": "11 دقائق",
        "order": 34,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L35",
        "courseId": "html-css-2022",
        "title": "الحلقة 35 - المتغيرات في CSS وإعداد الثيمات الداكنة والمضيئة تلقائياً",
        "duration": "14 دقائق",
        "order": 35,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L36",
        "courseId": "html-css-2022",
        "title": "الحلقة 36 - المتغيرات في CSS وإعداد الثيمات الداكنة والمضيئة تلقائياً",
        "duration": "13 دقائق",
        "order": 36,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L37",
        "courseId": "html-css-2022",
        "title": "الحلقة 37 - المتغيرات في CSS وإعداد الثيمات الداكنة والمضيئة تلقائياً",
        "duration": "12 دقائق",
        "order": 37,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L38",
        "courseId": "html-css-2022",
        "title": "الحلقة 38 - المتغيرات في CSS وإعداد الثيمات الداكنة والمضيئة تلقائياً",
        "duration": "8 دقائق",
        "order": 38,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L39",
        "courseId": "html-css-2022",
        "title": "الحلقة 39 - المتغيرات في CSS وإعداد الثيمات الداكنة والمضيئة تلقائياً",
        "duration": "12 دقائق",
        "order": 39,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L40",
        "courseId": "html-css-2022",
        "title": "الحلقة 40 - المتغيرات في CSS وإعداد الثيمات الداكنة والمضيئة تلقائياً",
        "duration": "11 دقائق",
        "order": 40,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L41",
        "courseId": "html-css-2022",
        "title": "الحلقة 41 - المتغيرات في CSS وإعداد الثيمات الداكنة والمضيئة تلقائياً",
        "duration": "8 دقائق",
        "order": 41,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L42",
        "courseId": "html-css-2022",
        "title": "الحلقة 42 - المتغيرات في CSS وإعداد الثيمات الداكنة والمضيئة تلقائياً",
        "duration": "12 دقائق",
        "order": 42,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L43",
        "courseId": "html-css-2022",
        "title": "الحلقة 43 - المتغيرات في CSS وإعداد الثيمات الداكنة والمضيئة تلقائياً",
        "duration": "12 دقائق",
        "order": 43,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L44",
        "courseId": "html-css-2022",
        "title": "الحلقة 44 - التحريكات والانتقالات ثلاثية الأبعاد Keyframe Animations",
        "duration": "12 دقائق",
        "order": 44,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L45",
        "courseId": "html-css-2022",
        "title": "الحلقة 45 - التحريكات والانتقالات ثلاثية الأبعاد Keyframe Animations",
        "duration": "15 دقائق",
        "order": 45,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L46",
        "courseId": "html-css-2022",
        "title": "الحلقة 46 - التحريكات والانتقالات ثلاثية الأبعاد Keyframe Animations",
        "duration": "12 دقائق",
        "order": 46,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L47",
        "courseId": "html-css-2022",
        "title": "الحلقة 47 - التحريكات والانتقالات ثلاثية الأبعاد Keyframe Animations",
        "duration": "8 دقائق",
        "order": 47,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L48",
        "courseId": "html-css-2022",
        "title": "الحلقة 48 - التحريكات والانتقالات ثلاثية الأبعاد Keyframe Animations",
        "duration": "9 دقائق",
        "order": 48,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L49",
        "courseId": "html-css-2022",
        "title": "الحلقة 49 - التحريكات والانتقالات ثلاثية الأبعاد Keyframe Animations",
        "duration": "8 دقائق",
        "order": 49,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L50",
        "courseId": "html-css-2022",
        "title": "الحلقة 50 - التحريكات والانتقالات ثلاثية الأبعاد Keyframe Animations",
        "duration": "11 دقائق",
        "order": 50,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L51",
        "courseId": "html-css-2022",
        "title": "الحلقة 51 - التحريكات والانتقالات ثلاثية الأبعاد Keyframe Animations",
        "duration": "9 دقائق",
        "order": 51,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L52",
        "courseId": "html-css-2022",
        "title": "الحلقة 52 - التحريكات والانتقالات ثلاثية الأبعاد Keyframe Animations",
        "duration": "10 دقائق",
        "order": 52,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L53",
        "courseId": "html-css-2022",
        "title": "الحلقة 53 - تطبيق عملي: تصميم واجهة لوحة تحكم كاملة Dashboard متجاوبة",
        "duration": "14 دقائق",
        "order": 53,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L54",
        "courseId": "html-css-2022",
        "title": "الحلقة 54 - تطبيق عملي: تصميم واجهة لوحة تحكم كاملة Dashboard متجاوبة",
        "duration": "9 دقائق",
        "order": 54,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L55",
        "courseId": "html-css-2022",
        "title": "الحلقة 55 - تطبيق عملي: تصميم واجهة لوحة تحكم كاملة Dashboard متجاوبة",
        "duration": "11 دقائق",
        "order": 55,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L56",
        "courseId": "html-css-2022",
        "title": "الحلقة 56 - تطبيق عملي: تصميم واجهة لوحة تحكم كاملة Dashboard متجاوبة",
        "duration": "12 دقائق",
        "order": 56,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L57",
        "courseId": "html-css-2022",
        "title": "الحلقة 57 - تطبيق عملي: تصميم واجهة لوحة تحكم كاملة Dashboard متجاوبة",
        "duration": "8 دقائق",
        "order": 57,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L58",
        "courseId": "html-css-2022",
        "title": "الحلقة 58 - تطبيق عملي: تصميم واجهة لوحة تحكم كاملة Dashboard متجاوبة",
        "duration": "10 دقائق",
        "order": 58,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L59",
        "courseId": "html-css-2022",
        "title": "الحلقة 59 - تطبيق عملي: تصميم واجهة لوحة تحكم كاملة Dashboard متجاوبة",
        "duration": "11 دقائق",
        "order": 59,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L60",
        "courseId": "html-css-2022",
        "title": "الحلقة 60 - تطبيق عملي: تصميم واجهة لوحة تحكم كاملة Dashboard متجاوبة",
        "duration": "10 دقائق",
        "order": 60,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L61",
        "courseId": "html-css-2022",
        "title": "الحلقة 61 - تطبيق عملي: تصميم واجهة لوحة تحكم كاملة Dashboard متجاوبة",
        "duration": "14 دقائق",
        "order": 61,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L62",
        "courseId": "html-css-2022",
        "title": "الحلقة 62 - تطبيق عملي: تصميم واجهة لوحة تحكم كاملة Dashboard متجاوبة",
        "duration": "10 دقائق",
        "order": 62,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L63",
        "courseId": "html-css-2022",
        "title": "الحلقة 63 - تطبيق عملي: تصميم واجهة لوحة تحكم كاملة Dashboard متجاوبة",
        "duration": "14 دقائق",
        "order": 63,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L64",
        "courseId": "html-css-2022",
        "title": "الحلقة 64 - تطبيق عملي: تصميم صفحة هبوط لشركة مع تأثيرات بصرية",
        "duration": "8 دقائق",
        "order": 64,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L65",
        "courseId": "html-css-2022",
        "title": "الحلقة 65 - تطبيق عملي: تصميم صفحة هبوط لشركة مع تأثيرات بصرية",
        "duration": "14 دقائق",
        "order": 65,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L66",
        "courseId": "html-css-2022",
        "title": "الحلقة 66 - تطبيق عملي: تصميم صفحة هبوط لشركة مع تأثيرات بصرية",
        "duration": "9 دقائق",
        "order": 66,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L67",
        "courseId": "html-css-2022",
        "title": "الحلقة 67 - تطبيق عملي: تصميم صفحة هبوط لشركة مع تأثيرات بصرية",
        "duration": "13 دقائق",
        "order": 67,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L68",
        "courseId": "html-css-2022",
        "title": "الحلقة 68 - تطبيق عملي: تصميم صفحة هبوط لشركة مع تأثيرات بصرية",
        "duration": "11 دقائق",
        "order": 68,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L69",
        "courseId": "html-css-2022",
        "title": "الحلقة 69 - تطبيق عملي: تصميم صفحة هبوط لشركة مع تأثيرات بصرية",
        "duration": "9 دقائق",
        "order": 69,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L70",
        "courseId": "html-css-2022",
        "title": "الحلقة 70 - تطبيق عملي: تصميم صفحة هبوط لشركة مع تأثيرات بصرية",
        "duration": "11 دقائق",
        "order": 70,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L71",
        "courseId": "html-css-2022",
        "title": "الحلقة 71 - تطبيق عملي: تصميم صفحة هبوط لشركة مع تأثيرات بصرية",
        "duration": "10 دقائق",
        "order": 71,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L72",
        "courseId": "html-css-2022",
        "title": "الحلقة 72 - تطبيق عملي: تصميم صفحة هبوط لشركة مع تأثيرات بصرية",
        "duration": "9 دقائق",
        "order": 72,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L73",
        "courseId": "html-css-2022",
        "title": "الحلقة 73 - تطبيق عملي: تصميم متجر إلكتروني متجاوب لعرض المنتجات",
        "duration": "12 دقائق",
        "order": 73,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L74",
        "courseId": "html-css-2022",
        "title": "الحلقة 74 - تطبيق عملي: تصميم متجر إلكتروني متجاوب لعرض المنتجات",
        "duration": "12 دقائق",
        "order": 74,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L75",
        "courseId": "html-css-2022",
        "title": "الحلقة 75 - تطبيق عملي: تصميم متجر إلكتروني متجاوب لعرض المنتجات",
        "duration": "14 دقائق",
        "order": 75,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L76",
        "courseId": "html-css-2022",
        "title": "الحلقة 76 - تطبيق عملي: تصميم متجر إلكتروني متجاوب لعرض المنتجات",
        "duration": "13 دقائق",
        "order": 76,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L77",
        "courseId": "html-css-2022",
        "title": "الحلقة 77 - تطبيق عملي: تصميم متجر إلكتروني متجاوب لعرض المنتجات",
        "duration": "14 دقائق",
        "order": 77,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L78",
        "courseId": "html-css-2022",
        "title": "الحلقة 78 - تطبيق عملي: تصميم متجر إلكتروني متجاوب لعرض المنتجات",
        "duration": "15 دقائق",
        "order": 78,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L79",
        "courseId": "html-css-2022",
        "title": "الحلقة 79 - تطبيق عملي: تصميم متجر إلكتروني متجاوب لعرض المنتجات",
        "duration": "9 دقائق",
        "order": 79,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L80",
        "courseId": "html-css-2022",
        "title": "الحلقة 80 - تطبيق عملي: تصميم متجر إلكتروني متجاوب لعرض المنتجات",
        "duration": "14 دقائق",
        "order": 80,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L81",
        "courseId": "html-css-2022",
        "title": "الحلقة 81 - مهارات الأرشفة SEO، تسريع الأداء وتحسين جودة الصور والرفع",
        "duration": "12 دقائق",
        "order": 81,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L82",
        "courseId": "html-css-2022",
        "title": "الحلقة 82 - مهارات الأرشفة SEO، تسريع الأداء وتحسين جودة الصور والرفع",
        "duration": "10 دقائق",
        "order": 82,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L83",
        "courseId": "html-css-2022",
        "title": "الحلقة 83 - مهارات الأرشفة SEO، تسريع الأداء وتحسين جودة الصور والرفع",
        "duration": "12 دقائق",
        "order": 83,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L84",
        "courseId": "html-css-2022",
        "title": "الحلقة 84 - مهارات الأرشفة SEO، تسريع الأداء وتحسين جودة الصور والرفع",
        "duration": "15 دقائق",
        "order": 84,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L85",
        "courseId": "html-css-2022",
        "title": "الحلقة 85 - مهارات الأرشفة SEO، تسريع الأداء وتحسين جودة الصور والرفع",
        "duration": "13 دقائق",
        "order": 85,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L86",
        "courseId": "html-css-2022",
        "title": "الحلقة 86 - مهارات الأرشفة SEO، تسريع الأداء وتحسين جودة الصور والرفع",
        "duration": "11 دقائق",
        "order": 86,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L87",
        "courseId": "html-css-2022",
        "title": "الحلقة 87 - مهارات الأرشفة SEO، تسريع الأداء وتحسين جودة الصور والرفع",
        "duration": "15 دقائق",
        "order": 87,
        "videoId": ""
      },
      {
        "id": "html-css-2022-L88",
        "courseId": "html-css-2022",
        "title": "الحلقة 88 - مهارات الأرشفة SEO، تسريع الأداء وتحسين جودة الصور والرفع",
        "duration": "8 دقائق",
        "order": 88,
        "videoId": ""
      }
    ]
  },
  {
    "id": "js-bootcamp",
    "title": "معسكر الجافا سكريبت الاحترافي (JavaScript BootCamp)",
    "description": "الكورس الأقوى للغة العصبية للويب. ستتعلم البرمجة الحقيقية والتحكم في عناصر الصفحة بالكامل، والتعامل مع الخوادم وهيكلة كودك بشكل نظيف.",
    "category": "Front-End",
    "year": "2021",
    "duration": "45 ساعة",
    "playlistId": "PLDoPjvoNmBAx3kiPlgRz-789gcKgrS8o0",
    "lessons": [
      {
        "id": "js-bootcamp-L1",
        "courseId": "js-bootcamp",
        "title": "الحلقة 1 - مقدمة الجافا سكريبت والمخرجات وعلامات الكونسول",
        "duration": "9 دقائق",
        "order": 1,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L2",
        "courseId": "js-bootcamp",
        "title": "الحلقة 2 - مقدمة الجافا سكريبت والمخرجات وعلامات الكونسول",
        "duration": "8 دقائق",
        "order": 2,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L3",
        "courseId": "js-bootcamp",
        "title": "الحلقة 3 - مقدمة الجافا سكريبت والمخرجات وعلامات الكونسول",
        "duration": "15 دقائق",
        "order": 3,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L4",
        "courseId": "js-bootcamp",
        "title": "الحلقة 4 - مقدمة الجافا سكريبت والمخرجات وعلامات الكونسول",
        "duration": "15 دقائق",
        "order": 4,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L5",
        "courseId": "js-bootcamp",
        "title": "الحلقة 5 - مقدمة الجافا سكريبت والمخرجات وعلامات الكونسول",
        "duration": "9 دقائق",
        "order": 5,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L6",
        "courseId": "js-bootcamp",
        "title": "الحلقة 6 - مقدمة الجافا سكريبت والمخرجات وعلامات الكونسول",
        "duration": "13 دقائق",
        "order": 6,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L7",
        "courseId": "js-bootcamp",
        "title": "الحلقة 7 - مقدمة الجافا سكريبت والمخرجات وعلامات الكونسول",
        "duration": "10 دقائق",
        "order": 7,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L8",
        "courseId": "js-bootcamp",
        "title": "الحلقة 8 - مقدمة الجافا سكريبت والمخرجات وعلامات الكونسول",
        "duration": "15 دقائق",
        "order": 8,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L9",
        "courseId": "js-bootcamp",
        "title": "الحلقة 9 - مقدمة الجافا سكريبت والمخرجات وعلامات الكونسول",
        "duration": "8 دقائق",
        "order": 9,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L10",
        "courseId": "js-bootcamp",
        "title": "الحلقة 10 - المتغيرات والـ Scope والـ Hosting والفرق بين var, let, const",
        "duration": "14 دقائق",
        "order": 10,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L11",
        "courseId": "js-bootcamp",
        "title": "الحلقة 11 - المتغيرات والـ Scope والـ Hosting والفرق بين var, let, const",
        "duration": "10 دقائق",
        "order": 11,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L12",
        "courseId": "js-bootcamp",
        "title": "الحلقة 12 - المتغيرات والـ Scope والـ Hosting والفرق بين var, let, const",
        "duration": "12 دقائق",
        "order": 12,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L13",
        "courseId": "js-bootcamp",
        "title": "الحلقة 13 - المتغيرات والـ Scope والـ Hosting والفرق بين var, let, const",
        "duration": "8 دقائق",
        "order": 13,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L14",
        "courseId": "js-bootcamp",
        "title": "الحلقة 14 - المتغيرات والـ Scope والـ Hosting والفرق بين var, let, const",
        "duration": "10 دقائق",
        "order": 14,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L15",
        "courseId": "js-bootcamp",
        "title": "الحلقة 15 - المتغيرات والـ Scope والـ Hosting والفرق بين var, let, const",
        "duration": "15 دقائق",
        "order": 15,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L16",
        "courseId": "js-bootcamp",
        "title": "الحلقة 16 - المتغيرات والـ Scope والـ Hosting والفرق بين var, let, const",
        "duration": "8 دقائق",
        "order": 16,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L17",
        "courseId": "js-bootcamp",
        "title": "الحلقة 17 - المتغيرات والـ Scope والـ Hosting والفرق بين var, let, const",
        "duration": "10 دقائق",
        "order": 17,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L18",
        "courseId": "js-bootcamp",
        "title": "الحلقة 18 - أنواع البيانات وسلاسل النصوص وخصائصها",
        "duration": "14 دقائق",
        "order": 18,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L19",
        "courseId": "js-bootcamp",
        "title": "الحلقة 19 - أنواع البيانات وسلاسل النصوص وخصائصها",
        "duration": "15 دقائق",
        "order": 19,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L20",
        "courseId": "js-bootcamp",
        "title": "الحلقة 20 - أنواع البيانات وسلاسل النصوص وخصائصها",
        "duration": "13 دقائق",
        "order": 20,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L21",
        "courseId": "js-bootcamp",
        "title": "الحلقة 21 - أنواع البيانات وسلاسل النصوص وخصائصها",
        "duration": "11 دقائق",
        "order": 21,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L22",
        "courseId": "js-bootcamp",
        "title": "الحلقة 22 - أنواع البيانات وسلاسل النصوص وخصائصها",
        "duration": "14 دقائق",
        "order": 22,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L23",
        "courseId": "js-bootcamp",
        "title": "الحلقة 23 - العمليات الحسابية والمنطقية والجمل الشرطية والتحقق",
        "duration": "11 دقائق",
        "order": 23,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L24",
        "courseId": "js-bootcamp",
        "title": "الحلقة 24 - العمليات الحسابية والمنطقية والجمل الشرطية والتحقق",
        "duration": "11 دقائق",
        "order": 24,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L25",
        "courseId": "js-bootcamp",
        "title": "الحلقة 25 - العمليات الحسابية والمنطقية والجمل الشرطية والتحقق",
        "duration": "9 دقائق",
        "order": 25,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L26",
        "courseId": "js-bootcamp",
        "title": "الحلقة 26 - العمليات الحسابية والمنطقية والجمل الشرطية والتحقق",
        "duration": "8 دقائق",
        "order": 26,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L27",
        "courseId": "js-bootcamp",
        "title": "الحلقة 27 - العمليات الحسابية والمنطقية والجمل الشرطية والتحقق",
        "duration": "15 دقائق",
        "order": 27,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L28",
        "courseId": "js-bootcamp",
        "title": "الحلقة 28 - العمليات الحسابية والمنطقية والجمل الشرطية والتحقق",
        "duration": "13 دقائق",
        "order": 28,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L29",
        "courseId": "js-bootcamp",
        "title": "الحلقة 29 - العمليات الحسابية والمنطقية والجمل الشرطية والتحقق",
        "duration": "15 دقائق",
        "order": 29,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L30",
        "courseId": "js-bootcamp",
        "title": "الحلقة 30 - العمليات الحسابية والمنطقية والجمل الشرطية والتحقق",
        "duration": "15 دقائق",
        "order": 30,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L31",
        "courseId": "js-bootcamp",
        "title": "الحلقة 31 - الحلقات التكرارية Loops بجميع أنواعها وشروط الإيقاف والاستمرار",
        "duration": "11 دقائق",
        "order": 31,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L32",
        "courseId": "js-bootcamp",
        "title": "الحلقة 32 - الحلقات التكرارية Loops بجميع أنواعها وشروط الإيقاف والاستمرار",
        "duration": "15 دقائق",
        "order": 32,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L33",
        "courseId": "js-bootcamp",
        "title": "الحلقة 33 - الحلقات التكرارية Loops بجميع أنواعها وشروط الإيقاف والاستمرار",
        "duration": "8 دقائق",
        "order": 33,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L34",
        "courseId": "js-bootcamp",
        "title": "الحلقة 34 - الحلقات التكرارية Loops بجميع أنواعها وشروط الإيقاف والاستمرار",
        "duration": "13 دقائق",
        "order": 34,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L35",
        "courseId": "js-bootcamp",
        "title": "الحلقة 35 - الحلقات التكرارية Loops بجميع أنواعها وشروط الإيقاف والاستمرار",
        "duration": "14 دقائق",
        "order": 35,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L36",
        "courseId": "js-bootcamp",
        "title": "الحلقة 36 - الحلقات التكرارية Loops بجميع أنواعها وشروط الإيقاف والاستمرار",
        "duration": "10 دقائق",
        "order": 36,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L37",
        "courseId": "js-bootcamp",
        "title": "الحلقة 37 - الحلقات التكرارية Loops بجميع أنواعها وشروط الإيقاف والاستمرار",
        "duration": "15 دقائق",
        "order": 37,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L38",
        "courseId": "js-bootcamp",
        "title": "الحلقة 38 - الحلقات التكرارية Loops بجميع أنواعها وشروط الإيقاف والاستمرار",
        "duration": "13 دقائق",
        "order": 38,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L39",
        "courseId": "js-bootcamp",
        "title": "الحلقة 39 - الحلقات التكرارية Loops بجميع أنواعها وشروط الإيقاف والاستمرار",
        "duration": "15 دقائق",
        "order": 39,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L40",
        "courseId": "js-bootcamp",
        "title": "الحلقة 40 - المصفوفات Arrays والتحكم الكامل بمحتوياتها وتصنيفها",
        "duration": "10 دقائق",
        "order": 40,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L41",
        "courseId": "js-bootcamp",
        "title": "الحلقة 41 - المصفوفات Arrays والتحكم الكامل بمحتوياتها وتصنيفها",
        "duration": "14 دقائق",
        "order": 41,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L42",
        "courseId": "js-bootcamp",
        "title": "الحلقة 42 - المصفوفات Arrays والتحكم الكامل بمحتوياتها وتصنيفها",
        "duration": "9 دقائق",
        "order": 42,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L43",
        "courseId": "js-bootcamp",
        "title": "الحلقة 43 - المصفوفات Arrays والتحكم الكامل بمحتوياتها وتصنيفها",
        "duration": "10 دقائق",
        "order": 43,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L44",
        "courseId": "js-bootcamp",
        "title": "الحلقة 44 - المصفوفات Arrays والتحكم الكامل بمحتوياتها وتصنيفها",
        "duration": "8 دقائق",
        "order": 44,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L45",
        "courseId": "js-bootcamp",
        "title": "الحلقة 45 - المصفوفات Arrays والتحكم الكامل بمحتوياتها وتصنيفها",
        "duration": "11 دقائق",
        "order": 45,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L46",
        "courseId": "js-bootcamp",
        "title": "الحلقة 46 - المصفوفات Arrays والتحكم الكامل بمحتوياتها وتصنيفها",
        "duration": "14 دقائق",
        "order": 46,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L47",
        "courseId": "js-bootcamp",
        "title": "الحلقة 47 - المصفوفات Arrays والتحكم الكامل بمحتوياتها وتصنيفها",
        "duration": "13 دقائق",
        "order": 47,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L48",
        "courseId": "js-bootcamp",
        "title": "الحلقة 48 - الدوال Functions والبارامترات الافتراضية والـ Arrow Functions",
        "duration": "9 دقائق",
        "order": 48,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L49",
        "courseId": "js-bootcamp",
        "title": "الحلقة 49 - الدوال Functions والبارامترات الافتراضية والـ Arrow Functions",
        "duration": "11 دقائق",
        "order": 49,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L50",
        "courseId": "js-bootcamp",
        "title": "الحلقة 50 - الدوال Functions والبارامترات الافتراضية والـ Arrow Functions",
        "duration": "11 دقائق",
        "order": 50,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L51",
        "courseId": "js-bootcamp",
        "title": "الحلقة 51 - الدوال Functions والبارامترات الافتراضية والـ Arrow Functions",
        "duration": "10 دقائق",
        "order": 51,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L52",
        "courseId": "js-bootcamp",
        "title": "الحلقة 52 - الدوال Functions والبارامترات الافتراضية والـ Arrow Functions",
        "duration": "11 دقائق",
        "order": 52,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L53",
        "courseId": "js-bootcamp",
        "title": "الحلقة 53 - الدوال Functions والبارامترات الافتراضية والـ Arrow Functions",
        "duration": "9 دقائق",
        "order": 53,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L54",
        "courseId": "js-bootcamp",
        "title": "الحلقة 54 - الدوال Functions والبارامترات الافتراضية والـ Arrow Functions",
        "duration": "12 دقائق",
        "order": 54,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L55",
        "courseId": "js-bootcamp",
        "title": "الحلقة 55 - الدوال Functions والبارامترات الافتراضية والـ Arrow Functions",
        "duration": "13 دقائق",
        "order": 55,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L56",
        "courseId": "js-bootcamp",
        "title": "الحلقة 56 - الدوال Functions والبارامترات الافتراضية والـ Arrow Functions",
        "duration": "11 دقائق",
        "order": 56,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L57",
        "courseId": "js-bootcamp",
        "title": "الحلقة 57 - الدوال الأعلى رتبة Higher Order Functions (Map, Filter, Reduce)",
        "duration": "13 دقائق",
        "order": 57,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L58",
        "courseId": "js-bootcamp",
        "title": "الحلقة 58 - الدوال الأعلى رتبة Higher Order Functions (Map, Filter, Reduce)",
        "duration": "12 دقائق",
        "order": 58,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L59",
        "courseId": "js-bootcamp",
        "title": "الحلقة 59 - الدوال الأعلى رتبة Higher Order Functions (Map, Filter, Reduce)",
        "duration": "10 دقائق",
        "order": 59,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L60",
        "courseId": "js-bootcamp",
        "title": "الحلقة 60 - الدوال الأعلى رتبة Higher Order Functions (Map, Filter, Reduce)",
        "duration": "8 دقائق",
        "order": 60,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L61",
        "courseId": "js-bootcamp",
        "title": "الحلقة 61 - الدوال الأعلى رتبة Higher Order Functions (Map, Filter, Reduce)",
        "duration": "14 دقائق",
        "order": 61,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L62",
        "courseId": "js-bootcamp",
        "title": "الحلقة 62 - الدوال الأعلى رتبة Higher Order Functions (Map, Filter, Reduce)",
        "duration": "9 دقائق",
        "order": 62,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L63",
        "courseId": "js-bootcamp",
        "title": "الحلقة 63 - الدوال الأعلى رتبة Higher Order Functions (Map, Filter, Reduce)",
        "duration": "8 دقائق",
        "order": 63,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L64",
        "courseId": "js-bootcamp",
        "title": "الحلقة 64 - الكائنات Objects والهيكلة وإضافة واستدعاء البيانات",
        "duration": "15 دقائق",
        "order": 64,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L65",
        "courseId": "js-bootcamp",
        "title": "الحلقة 65 - الكائنات Objects والهيكلة وإضافة واستدعاء البيانات",
        "duration": "12 دقائق",
        "order": 65,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L66",
        "courseId": "js-bootcamp",
        "title": "الحلقة 66 - الكائنات Objects والهيكلة وإضافة واستدعاء البيانات",
        "duration": "14 دقائق",
        "order": 66,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L67",
        "courseId": "js-bootcamp",
        "title": "الحلقة 67 - الكائنات Objects والهيكلة وإضافة واستدعاء البيانات",
        "duration": "13 دقائق",
        "order": 67,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L68",
        "courseId": "js-bootcamp",
        "title": "الحلقة 68 - الكائنات Objects والهيكلة وإضافة واستدعاء البيانات",
        "duration": "15 دقائق",
        "order": 68,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L69",
        "courseId": "js-bootcamp",
        "title": "الحلقة 69 - الكائنات Objects والهيكلة وإضافة واستدعاء البيانات",
        "duration": "10 دقائق",
        "order": 69,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L70",
        "courseId": "js-bootcamp",
        "title": "الحلقة 70 - الكائنات Objects والهيكلة وإضافة واستدعاء البيانات",
        "duration": "8 دقائق",
        "order": 70,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L71",
        "courseId": "js-bootcamp",
        "title": "الحلقة 71 - فهم وتحديد عناصر الـ DOM (Document Object Model)",
        "duration": "12 دقائق",
        "order": 71,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L72",
        "courseId": "js-bootcamp",
        "title": "الحلقة 72 - فهم وتحديد عناصر الـ DOM (Document Object Model)",
        "duration": "13 دقائق",
        "order": 72,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L73",
        "courseId": "js-bootcamp",
        "title": "الحلقة 73 - فهم وتحديد عناصر الـ DOM (Document Object Model)",
        "duration": "14 دقائق",
        "order": 73,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L74",
        "courseId": "js-bootcamp",
        "title": "الحلقة 74 - فهم وتحديد عناصر الـ DOM (Document Object Model)",
        "duration": "11 دقائق",
        "order": 74,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L75",
        "courseId": "js-bootcamp",
        "title": "الحلقة 75 - فهم وتحديد عناصر الـ DOM (Document Object Model)",
        "duration": "13 دقائق",
        "order": 75,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L76",
        "courseId": "js-bootcamp",
        "title": "الحلقة 76 - فهم وتحديد عناصر الـ DOM (Document Object Model)",
        "duration": "12 دقائق",
        "order": 76,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L77",
        "courseId": "js-bootcamp",
        "title": "الحلقة 77 - فهم وتحديد عناصر الـ DOM (Document Object Model)",
        "duration": "11 دقائق",
        "order": 77,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L78",
        "courseId": "js-bootcamp",
        "title": "الحلقة 78 - فهم وتحديد عناصر الـ DOM (Document Object Model)",
        "duration": "13 دقائق",
        "order": 78,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L79",
        "courseId": "js-bootcamp",
        "title": "الحلقة 79 - فهم وتحديد عناصر الـ DOM (Document Object Model)",
        "duration": "15 دقائق",
        "order": 79,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L80",
        "courseId": "js-bootcamp",
        "title": "الحلقة 80 - فهم وتحديد عناصر الـ DOM (Document Object Model)",
        "duration": "11 دقائق",
        "order": 80,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L81",
        "courseId": "js-bootcamp",
        "title": "الحلقة 81 - فهم وتحديد عناصر الـ DOM (Document Object Model)",
        "duration": "12 دقائق",
        "order": 81,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L82",
        "courseId": "js-bootcamp",
        "title": "الحلقة 82 - فهم وتحديد عناصر الـ DOM (Document Object Model)",
        "duration": "11 دقائق",
        "order": 82,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L83",
        "courseId": "js-bootcamp",
        "title": "الحلقة 83 - فهم وتحديد عناصر الـ DOM (Document Object Model)",
        "duration": "13 دقائق",
        "order": 83,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L84",
        "courseId": "js-bootcamp",
        "title": "الحلقة 84 - فهم وتحديد عناصر الـ DOM (Document Object Model)",
        "duration": "14 دقائق",
        "order": 84,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L85",
        "courseId": "js-bootcamp",
        "title": "الحلقة 85 - فهم وتحديد عناصر الـ DOM (Document Object Model)",
        "duration": "14 دقائق",
        "order": 85,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L86",
        "courseId": "js-bootcamp",
        "title": "الحلقة 86 - التحكم بعناصر HTML وتعديلها وإنشاؤها وتطبيق التنسيقات عبر الـ DOM",
        "duration": "14 دقائق",
        "order": 86,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L87",
        "courseId": "js-bootcamp",
        "title": "الحلقة 87 - التحكم بعناصر HTML وتعديلها وإنشاؤها وتطبيق التنسيقات عبر الـ DOM",
        "duration": "12 دقائق",
        "order": 87,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L88",
        "courseId": "js-bootcamp",
        "title": "الحلقة 88 - التحكم بعناصر HTML وتعديلها وإنشاؤها وتطبيق التنسيقات عبر الـ DOM",
        "duration": "9 دقائق",
        "order": 88,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L89",
        "courseId": "js-bootcamp",
        "title": "الحلقة 89 - التحكم بعناصر HTML وتعديلها وإنشاؤها وتطبيق التنسيقات عبر الـ DOM",
        "duration": "9 دقائق",
        "order": 89,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L90",
        "courseId": "js-bootcamp",
        "title": "الحلقة 90 - التحكم بعناصر HTML وتعديلها وإنشاؤها وتطبيق التنسيقات عبر الـ DOM",
        "duration": "11 دقائق",
        "order": 90,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L91",
        "courseId": "js-bootcamp",
        "title": "الحلقة 91 - التحكم بعناصر HTML وتعديلها وإنشاؤها وتطبيق التنسيقات عبر الـ DOM",
        "duration": "12 دقائق",
        "order": 91,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L92",
        "courseId": "js-bootcamp",
        "title": "الحلقة 92 - التحكم بعناصر HTML وتعديلها وإنشاؤها وتطبيق التنسيقات عبر الـ DOM",
        "duration": "15 دقائق",
        "order": 92,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L93",
        "courseId": "js-bootcamp",
        "title": "الحلقة 93 - التحكم بعناصر HTML وتعديلها وإنشاؤها وتطبيق التنسيقات عبر الـ DOM",
        "duration": "12 دقائق",
        "order": 93,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L94",
        "courseId": "js-bootcamp",
        "title": "الحلقة 94 - التحكم بعناصر HTML وتعديلها وإنشاؤها وتطبيق التنسيقات عبر الـ DOM",
        "duration": "8 دقائق",
        "order": 94,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L95",
        "courseId": "js-bootcamp",
        "title": "الحلقة 95 - التحكم بعناصر HTML وتعديلها وإنشاؤها وتطبيق التنسيقات عبر الـ DOM",
        "duration": "11 دقائق",
        "order": 95,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L96",
        "courseId": "js-bootcamp",
        "title": "الحلقة 96 - التحكم بعناصر HTML وتعديلها وإنشاؤها وتطبيق التنسيقات عبر الـ DOM",
        "duration": "10 دقائق",
        "order": 96,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L97",
        "courseId": "js-bootcamp",
        "title": "الحلقة 97 - التحكم بعناصر HTML وتعديلها وإنشاؤها وتطبيق التنسيقات عبر الـ DOM",
        "duration": "12 دقائق",
        "order": 97,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L98",
        "courseId": "js-bootcamp",
        "title": "الحلقة 98 - التحكم بعناصر HTML وتعديلها وإنشاؤها وتطبيق التنسيقات عبر الـ DOM",
        "duration": "12 دقائق",
        "order": 98,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L99",
        "courseId": "js-bootcamp",
        "title": "الحلقة 99 - التحكم بعناصر HTML وتعديلها وإنشاؤها وتطبيق التنسيقات عبر الـ DOM",
        "duration": "14 دقائق",
        "order": 99,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L100",
        "courseId": "js-bootcamp",
        "title": "الحلقة 100 - التحكم بعناصر HTML وتعديلها وإنشاؤها وتطبيق التنسيقات عبر الـ DOM",
        "duration": "10 دقائق",
        "order": 100,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L101",
        "courseId": "js-bootcamp",
        "title": "الحلقة 101 - التحكم بعناصر HTML وتعديلها وإنشاؤها وتطبيق التنسيقات عبر الـ DOM",
        "duration": "11 دقائق",
        "order": 101,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L102",
        "courseId": "js-bootcamp",
        "title": "الحلقة 102 - إدارة الأحداث (Events Handler) وتفاعلات الفأرة ولوحة المفاتيح",
        "duration": "9 دقائق",
        "order": 102,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L103",
        "courseId": "js-bootcamp",
        "title": "الحلقة 103 - إدارة الأحداث (Events Handler) وتفاعلات الفأرة ولوحة المفاتيح",
        "duration": "9 دقائق",
        "order": 103,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L104",
        "courseId": "js-bootcamp",
        "title": "الحلقة 104 - إدارة الأحداث (Events Handler) وتفاعلات الفأرة ولوحة المفاتيح",
        "duration": "13 دقائق",
        "order": 104,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L105",
        "courseId": "js-bootcamp",
        "title": "الحلقة 105 - إدارة الأحداث (Events Handler) وتفاعلات الفأرة ولوحة المفاتيح",
        "duration": "8 دقائق",
        "order": 105,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L106",
        "courseId": "js-bootcamp",
        "title": "الحلقة 106 - إدارة الأحداث (Events Handler) وتفاعلات الفأرة ولوحة المفاتيح",
        "duration": "15 دقائق",
        "order": 106,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L107",
        "courseId": "js-bootcamp",
        "title": "الحلقة 107 - إدارة الأحداث (Events Handler) وتفاعلات الفأرة ولوحة المفاتيح",
        "duration": "13 دقائق",
        "order": 107,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L108",
        "courseId": "js-bootcamp",
        "title": "الحلقة 108 - إدارة الأحداث (Events Handler) وتفاعلات الفأرة ولوحة المفاتيح",
        "duration": "15 دقائق",
        "order": 108,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L109",
        "courseId": "js-bootcamp",
        "title": "الحلقة 109 - إدارة الأحداث (Events Handler) وتفاعلات الفأرة ولوحة المفاتيح",
        "duration": "11 دقائق",
        "order": 109,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L110",
        "courseId": "js-bootcamp",
        "title": "الحلقة 110 - إدارة الأحداث (Events Handler) وتفاعلات الفأرة ولوحة المفاتيح",
        "duration": "12 دقائق",
        "order": 110,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L111",
        "courseId": "js-bootcamp",
        "title": "الحلقة 111 - إدارة الأحداث (Events Handler) وتفاعلات الفأرة ولوحة المفاتيح",
        "duration": "10 دقائق",
        "order": 111,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L112",
        "courseId": "js-bootcamp",
        "title": "الحلقة 112 - إدارة الأحداث (Events Handler) وتفاعلات الفأرة ولوحة المفاتيح",
        "duration": "15 دقائق",
        "order": 112,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L113",
        "courseId": "js-bootcamp",
        "title": "الحلقة 113 - إدارة الأحداث (Events Handler) وتفاعلات الفأرة ولوحة المفاتيح",
        "duration": "9 دقائق",
        "order": 113,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L114",
        "courseId": "js-bootcamp",
        "title": "الحلقة 114 - إدارة الأحداث (Events Handler) وتفاعلات الفأرة ولوحة المفاتيح",
        "duration": "12 دقائق",
        "order": 114,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L115",
        "courseId": "js-bootcamp",
        "title": "الحلقة 115 - كائنات الـ BOM (Browser Object Model) والتحكم بالمتصفح",
        "duration": "8 دقائق",
        "order": 115,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L116",
        "courseId": "js-bootcamp",
        "title": "الحلقة 116 - كائنات الـ BOM (Browser Object Model) والتحكم بالمتصفح",
        "duration": "15 دقائق",
        "order": 116,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L117",
        "courseId": "js-bootcamp",
        "title": "الحلقة 117 - كائنات الـ BOM (Browser Object Model) والتحكم بالمتصفح",
        "duration": "11 دقائق",
        "order": 117,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L118",
        "courseId": "js-bootcamp",
        "title": "الحلقة 118 - كائنات الـ BOM (Browser Object Model) والتحكم بالمتصفح",
        "duration": "13 دقائق",
        "order": 118,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L119",
        "courseId": "js-bootcamp",
        "title": "الحلقة 119 - كائنات الـ BOM (Browser Object Model) والتحكم بالمتصفح",
        "duration": "13 دقائق",
        "order": 119,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L120",
        "courseId": "js-bootcamp",
        "title": "الحلقة 120 - كائنات الـ BOM (Browser Object Model) والتحكم بالمتصفح",
        "duration": "14 دقائق",
        "order": 120,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L121",
        "courseId": "js-bootcamp",
        "title": "الحلقة 121 - كائنات الـ BOM (Browser Object Model) والتحكم بالمتصفح",
        "duration": "14 دقائق",
        "order": 121,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L122",
        "courseId": "js-bootcamp",
        "title": "الحلقة 122 - كائنات الـ BOM (Browser Object Model) والتحكم بالمتصفح",
        "duration": "12 دقائق",
        "order": 122,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L123",
        "courseId": "js-bootcamp",
        "title": "الحلقة 123 - التخزين المحلي والمؤقت Local Storage & Session Storage",
        "duration": "12 دقائق",
        "order": 123,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L124",
        "courseId": "js-bootcamp",
        "title": "الحلقة 124 - التخزين المحلي والمؤقت Local Storage & Session Storage",
        "duration": "9 دقائق",
        "order": 124,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L125",
        "courseId": "js-bootcamp",
        "title": "الحلقة 125 - التخزين المحلي والمؤقت Local Storage & Session Storage",
        "duration": "10 دقائق",
        "order": 125,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L126",
        "courseId": "js-bootcamp",
        "title": "الحلقة 126 - التخزين المحلي والمؤقت Local Storage & Session Storage",
        "duration": "14 دقائق",
        "order": 126,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L127",
        "courseId": "js-bootcamp",
        "title": "الحلقة 127 - التخزين المحلي والمؤقت Local Storage & Session Storage",
        "duration": "8 دقائق",
        "order": 127,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L128",
        "courseId": "js-bootcamp",
        "title": "الحلقة 128 - التخزين المحلي والمؤقت Local Storage & Session Storage",
        "duration": "13 دقائق",
        "order": 128,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L129",
        "courseId": "js-bootcamp",
        "title": "الحلقة 129 - التخزين المحلي والمؤقت Local Storage & Session Storage",
        "duration": "9 دقائق",
        "order": 129,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L130",
        "courseId": "js-bootcamp",
        "title": "الحلقة 130 - التخزين المحلي والمؤقت Local Storage & Session Storage",
        "duration": "11 دقائق",
        "order": 130,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L131",
        "courseId": "js-bootcamp",
        "title": "الحلقة 131 - التخزين المحلي والمؤقت Local Storage & Session Storage",
        "duration": "14 دقائق",
        "order": 131,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L132",
        "courseId": "js-bootcamp",
        "title": "الحلقة 132 - التخزين المحلي والمؤقت Local Storage & Session Storage",
        "duration": "13 دقائق",
        "order": 132,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L133",
        "courseId": "js-bootcamp",
        "title": "الحلقة 133 - التخزين المحلي والمؤقت Local Storage & Session Storage",
        "duration": "8 دقائق",
        "order": 133,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L134",
        "courseId": "js-bootcamp",
        "title": "الحلقة 134 - البرمجة كائنية التوجه OOP وتصميم الأصناف والوراثة",
        "duration": "10 دقائق",
        "order": 134,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L135",
        "courseId": "js-bootcamp",
        "title": "الحلقة 135 - البرمجة كائنية التوجه OOP وتصميم الأصناف والوراثة",
        "duration": "9 دقائق",
        "order": 135,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L136",
        "courseId": "js-bootcamp",
        "title": "الحلقة 136 - البرمجة كائنية التوجه OOP وتصميم الأصناف والوراثة",
        "duration": "9 دقائق",
        "order": 136,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L137",
        "courseId": "js-bootcamp",
        "title": "الحلقة 137 - البرمجة كائنية التوجه OOP وتصميم الأصناف والوراثة",
        "duration": "8 دقائق",
        "order": 137,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L138",
        "courseId": "js-bootcamp",
        "title": "الحلقة 138 - البرمجة كائنية التوجه OOP وتصميم الأصناف والوراثة",
        "duration": "10 دقائق",
        "order": 138,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L139",
        "courseId": "js-bootcamp",
        "title": "الحلقة 139 - البرمجة كائنية التوجه OOP وتصميم الأصناف والوراثة",
        "duration": "9 دقائق",
        "order": 139,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L140",
        "courseId": "js-bootcamp",
        "title": "الحلقة 140 - البرمجة كائنية التوجه OOP وتصميم الأصناف والوراثة",
        "duration": "8 دقائق",
        "order": 140,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L141",
        "courseId": "js-bootcamp",
        "title": "الحلقة 141 - البرمجة كائنية التوجه OOP وتصميم الأصناف والوراثة",
        "duration": "12 دقائق",
        "order": 141,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L142",
        "courseId": "js-bootcamp",
        "title": "الحلقة 142 - البرمجة كائنية التوجه OOP وتصميم الأصناف والوراثة",
        "duration": "12 دقائق",
        "order": 142,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L143",
        "courseId": "js-bootcamp",
        "title": "الحلقة 143 - البرمجة كائنية التوجه OOP وتصميم الأصناف والوراثة",
        "duration": "14 دقائق",
        "order": 143,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L144",
        "courseId": "js-bootcamp",
        "title": "الحلقة 144 - البرمجة كائنية التوجه OOP وتصميم الأصناف والوراثة",
        "duration": "10 دقائق",
        "order": 144,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L145",
        "courseId": "js-bootcamp",
        "title": "الحلقة 145 - البرمجة كائنية التوجه OOP وتصميم الأصناف والوراثة",
        "duration": "12 دقائق",
        "order": 145,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L146",
        "courseId": "js-bootcamp",
        "title": "الحلقة 146 - البرمجة كائنية التوجه OOP وتصميم الأصناف والوراثة",
        "duration": "8 دقائق",
        "order": 146,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L147",
        "courseId": "js-bootcamp",
        "title": "الحلقة 147 - التعابير المنتظمة Regular Expressions ومطابقة المدخلات",
        "duration": "12 دقائق",
        "order": 147,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L148",
        "courseId": "js-bootcamp",
        "title": "الحلقة 148 - التعابير المنتظمة Regular Expressions ومطابقة المدخلات",
        "duration": "9 دقائق",
        "order": 148,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L149",
        "courseId": "js-bootcamp",
        "title": "الحلقة 149 - التعابير المنتظمة Regular Expressions ومطابقة المدخلات",
        "duration": "13 دقائق",
        "order": 149,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L150",
        "courseId": "js-bootcamp",
        "title": "الحلقة 150 - التعابير المنتظمة Regular Expressions ومطابقة المدخلات",
        "duration": "11 دقائق",
        "order": 150,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L151",
        "courseId": "js-bootcamp",
        "title": "الحلقة 151 - التعابير المنتظمة Regular Expressions ومطابقة المدخلات",
        "duration": "13 دقائق",
        "order": 151,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L152",
        "courseId": "js-bootcamp",
        "title": "الحلقة 152 - التعابير المنتظمة Regular Expressions ومطابقة المدخلات",
        "duration": "14 دقائق",
        "order": 152,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L153",
        "courseId": "js-bootcamp",
        "title": "الحلقة 153 - التعابير المنتظمة Regular Expressions ومطابقة المدخلات",
        "duration": "10 دقائق",
        "order": 153,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L154",
        "courseId": "js-bootcamp",
        "title": "الحلقة 154 - التعابير المنتظمة Regular Expressions ومطابقة المدخلات",
        "duration": "13 دقائق",
        "order": 154,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L155",
        "courseId": "js-bootcamp",
        "title": "الحلقة 155 - التعابير المنتظمة Regular Expressions ومطابقة المدخلات",
        "duration": "10 دقائق",
        "order": 155,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L156",
        "courseId": "js-bootcamp",
        "title": "الحلقة 156 - التعابير المنتظمة Regular Expressions ومطابقة المدخلات",
        "duration": "9 دقائق",
        "order": 156,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L157",
        "courseId": "js-bootcamp",
        "title": "الحلقة 157 - التعابير المنتظمة Regular Expressions ومطابقة المدخلات",
        "duration": "9 دقائق",
        "order": 157,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L158",
        "courseId": "js-bootcamp",
        "title": "الحلقة 158 - التعابير المنتظمة Regular Expressions ومطابقة المدخلات",
        "duration": "14 دقائق",
        "order": 158,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L159",
        "courseId": "js-bootcamp",
        "title": "الحلقة 159 - معالجة البيانات غير المتزامنة وتطبيقات الـ JSON",
        "duration": "11 دقائق",
        "order": 159,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L160",
        "courseId": "js-bootcamp",
        "title": "الحلقة 160 - معالجة البيانات غير المتزامنة وتطبيقات الـ JSON",
        "duration": "10 دقائق",
        "order": 160,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L161",
        "courseId": "js-bootcamp",
        "title": "الحلقة 161 - معالجة البيانات غير المتزامنة وتطبيقات الـ JSON",
        "duration": "9 دقائق",
        "order": 161,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L162",
        "courseId": "js-bootcamp",
        "title": "الحلقة 162 - معالجة البيانات غير المتزامنة وتطبيقات الـ JSON",
        "duration": "12 دقائق",
        "order": 162,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L163",
        "courseId": "js-bootcamp",
        "title": "الحلقة 163 - معالجة البيانات غير المتزامنة وتطبيقات الـ JSON",
        "duration": "13 دقائق",
        "order": 163,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L164",
        "courseId": "js-bootcamp",
        "title": "الحلقة 164 - معالجة البيانات غير المتزامنة وتطبيقات الـ JSON",
        "duration": "8 دقائق",
        "order": 164,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L165",
        "courseId": "js-bootcamp",
        "title": "الحلقة 165 - معالجة البيانات غير المتزامنة وتطبيقات الـ JSON",
        "duration": "8 دقائق",
        "order": 165,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L166",
        "courseId": "js-bootcamp",
        "title": "الحلقة 166 - معالجة البيانات غير المتزامنة وتطبيقات الـ JSON",
        "duration": "10 دقائق",
        "order": 166,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L167",
        "courseId": "js-bootcamp",
        "title": "الحلقة 167 - معالجة البيانات غير المتزامنة وتطبيقات الـ JSON",
        "duration": "13 دقائق",
        "order": 167,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L168",
        "courseId": "js-bootcamp",
        "title": "الحلقة 168 - معالجة البيانات غير المتزامنة وتطبيقات الـ JSON",
        "duration": "13 دقائق",
        "order": 168,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L169",
        "courseId": "js-bootcamp",
        "title": "الحلقة 169 - شرح مفصل لـ Promises والـ Ajax والـ Fetch API",
        "duration": "11 دقائق",
        "order": 169,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L170",
        "courseId": "js-bootcamp",
        "title": "الحلقة 170 - شرح مفصل لـ Promises والـ Ajax والـ Fetch API",
        "duration": "15 دقائق",
        "order": 170,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L171",
        "courseId": "js-bootcamp",
        "title": "الحلقة 171 - شرح مفصل لـ Promises والـ Ajax والـ Fetch API",
        "duration": "8 دقائق",
        "order": 171,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L172",
        "courseId": "js-bootcamp",
        "title": "الحلقة 172 - شرح مفصل لـ Promises والـ Ajax والـ Fetch API",
        "duration": "12 دقائق",
        "order": 172,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L173",
        "courseId": "js-bootcamp",
        "title": "الحلقة 173 - شرح مفصل لـ Promises والـ Ajax والـ Fetch API",
        "duration": "14 دقائق",
        "order": 173,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L174",
        "courseId": "js-bootcamp",
        "title": "الحلقة 174 - شرح مفصل لـ Promises والـ Ajax والـ Fetch API",
        "duration": "13 دقائق",
        "order": 174,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L175",
        "courseId": "js-bootcamp",
        "title": "الحلقة 175 - شرح مفصل لـ Promises والـ Ajax والـ Fetch API",
        "duration": "9 دقائق",
        "order": 175,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L176",
        "courseId": "js-bootcamp",
        "title": "الحلقة 176 - شرح مفصل لـ Promises والـ Ajax والـ Fetch API",
        "duration": "11 دقائق",
        "order": 176,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L177",
        "courseId": "js-bootcamp",
        "title": "الحلقة 177 - شرح مفصل لـ Promises والـ Ajax والـ Fetch API",
        "duration": "12 دقائق",
        "order": 177,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L178",
        "courseId": "js-bootcamp",
        "title": "الحلقة 178 - شرح مفصل لـ Promises والـ Ajax والـ Fetch API",
        "duration": "8 دقائق",
        "order": 178,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L179",
        "courseId": "js-bootcamp",
        "title": "الحلقة 179 - تطبيقات عملية متقدمة وبناء مشاريع كاملة بالجافا سكريبت",
        "duration": "15 دقائق",
        "order": 179,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L180",
        "courseId": "js-bootcamp",
        "title": "الحلقة 180 - تطبيقات عملية متقدمة وبناء مشاريع كاملة بالجافا سكريبت",
        "duration": "8 دقائق",
        "order": 180,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L181",
        "courseId": "js-bootcamp",
        "title": "الحلقة 181 - تطبيقات عملية متقدمة وبناء مشاريع كاملة بالجافا سكريبت",
        "duration": "11 دقائق",
        "order": 181,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L182",
        "courseId": "js-bootcamp",
        "title": "الحلقة 182 - تطبيقات عملية متقدمة وبناء مشاريع كاملة بالجافا سكريبت",
        "duration": "12 دقائق",
        "order": 182,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L183",
        "courseId": "js-bootcamp",
        "title": "الحلقة 183 - تطبيقات عملية متقدمة وبناء مشاريع كاملة بالجافا سكريبت",
        "duration": "13 دقائق",
        "order": 183,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L184",
        "courseId": "js-bootcamp",
        "title": "الحلقة 184 - تطبيقات عملية متقدمة وبناء مشاريع كاملة بالجافا سكريبت",
        "duration": "11 دقائق",
        "order": 184,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L185",
        "courseId": "js-bootcamp",
        "title": "الحلقة 185 - تطبيقات عملية متقدمة وبناء مشاريع كاملة بالجافا سكريبت",
        "duration": "13 دقائق",
        "order": 185,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L186",
        "courseId": "js-bootcamp",
        "title": "الحلقة 186 - تطبيقات عملية متقدمة وبناء مشاريع كاملة بالجافا سكريبت",
        "duration": "8 دقائق",
        "order": 186,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L187",
        "courseId": "js-bootcamp",
        "title": "الحلقة 187 - تطبيقات عملية متقدمة وبناء مشاريع كاملة بالجافا سكريبت",
        "duration": "9 دقائق",
        "order": 187,
        "videoId": ""
      },
      {
        "id": "js-bootcamp-L188",
        "courseId": "js-bootcamp",
        "title": "الحلقة 188 - تطبيقات عملية متقدمة وبناء مشاريع كاملة بالجافا سكريبت",
        "duration": "14 دقائق",
        "order": 188,
        "videoId": ""
      }
    ]
  },
  {
    "id": "react-js",
    "title": "كورس بناء تطبيقات الويب باستخدام مكتبة React JS",
    "description": "انتقل لمستوى المحترفين وابنِ تطبيقات ويب ذات الصفحة الواحدة (SPA) ذات كفاءة خارقة وإعادة استخدام متقنة للمكونات.",
    "category": "Front-End",
    "year": "2022",
    "duration": "20 ساعة",
    "playlistId": "PLDoPjvoNmBAw0K5Iu9uL8Vv-R6zKz0N1S",
    "lessons": [
      {
        "id": "react-js-L1",
        "courseId": "react-js",
        "title": "الحلقة 1 - مقدمة React ومفهوم الـ Components والتحضير بـ Vite",
        "duration": "8 دقائق",
        "order": 1,
        "videoId": ""
      },
      {
        "id": "react-js-L2",
        "courseId": "react-js",
        "title": "الحلقة 2 - مقدمة React ومفهوم الـ Components والتحضير بـ Vite",
        "duration": "13 دقائق",
        "order": 2,
        "videoId": ""
      },
      {
        "id": "react-js-L3",
        "courseId": "react-js",
        "title": "الحلقة 3 - مقدمة React ومفهوم الـ Components والتحضير بـ Vite",
        "duration": "10 دقائق",
        "order": 3,
        "videoId": ""
      },
      {
        "id": "react-js-L4",
        "courseId": "react-js",
        "title": "الحلقة 4 - مقدمة React ومفهوم الـ Components والتحضير بـ Vite",
        "duration": "9 دقائق",
        "order": 4,
        "videoId": ""
      },
      {
        "id": "react-js-L5",
        "courseId": "react-js",
        "title": "الحلقة 5 - لغة JSX وكيفية دمج الـ HTML مع الـ JavaScript",
        "duration": "12 دقائق",
        "order": 5,
        "videoId": ""
      },
      {
        "id": "react-js-L6",
        "courseId": "react-js",
        "title": "الحلقة 6 - لغة JSX وكيفية دمج الـ HTML مع الـ JavaScript",
        "duration": "9 دقائق",
        "order": 6,
        "videoId": ""
      },
      {
        "id": "react-js-L7",
        "courseId": "react-js",
        "title": "الحلقة 7 - لغة JSX وكيفية دمج الـ HTML مع الـ JavaScript",
        "duration": "14 دقائق",
        "order": 7,
        "videoId": ""
      },
      {
        "id": "react-js-L8",
        "courseId": "react-js",
        "title": "الحلقة 8 - لغة JSX وكيفية دمج الـ HTML مع الـ JavaScript",
        "duration": "8 دقائق",
        "order": 8,
        "videoId": ""
      },
      {
        "id": "react-js-L9",
        "courseId": "react-js",
        "title": "الحلقة 9 - الـ Props وتمرير البيانات بين المكونات",
        "duration": "14 دقائق",
        "order": 9,
        "videoId": ""
      },
      {
        "id": "react-js-L10",
        "courseId": "react-js",
        "title": "الحلقة 10 - الـ Props وتمرير البيانات بين المكونات",
        "duration": "8 دقائق",
        "order": 10,
        "videoId": ""
      },
      {
        "id": "react-js-L11",
        "courseId": "react-js",
        "title": "الحلقة 11 - الـ Props وتمرير البيانات بين المكونات",
        "duration": "12 دقائق",
        "order": 11,
        "videoId": ""
      },
      {
        "id": "react-js-L12",
        "courseId": "react-js",
        "title": "الحلقة 12 - الـ Props وتمرير البيانات بين المكونات",
        "duration": "15 دقائق",
        "order": 12,
        "videoId": ""
      },
      {
        "id": "react-js-L13",
        "courseId": "react-js",
        "title": "الحلقة 13 - إدارة الـ State واستخدام useState والـ Hooks",
        "duration": "13 دقائق",
        "order": 13,
        "videoId": ""
      },
      {
        "id": "react-js-L14",
        "courseId": "react-js",
        "title": "الحلقة 14 - إدارة الـ State واستخدام useState والـ Hooks",
        "duration": "15 دقائق",
        "order": 14,
        "videoId": ""
      },
      {
        "id": "react-js-L15",
        "courseId": "react-js",
        "title": "الحلقة 15 - إدارة الـ State واستخدام useState والـ Hooks",
        "duration": "8 دقائق",
        "order": 15,
        "videoId": ""
      },
      {
        "id": "react-js-L16",
        "courseId": "react-js",
        "title": "الحلقة 16 - إدارة الـ State واستخدام useState والـ Hooks",
        "duration": "15 دقائق",
        "order": 16,
        "videoId": ""
      },
      {
        "id": "react-js-L17",
        "courseId": "react-js",
        "title": "الحلقة 17 - دورة حياة المكون واستخدام useEffect بشكل سليم",
        "duration": "8 دقائق",
        "order": 17,
        "videoId": ""
      },
      {
        "id": "react-js-L18",
        "courseId": "react-js",
        "title": "الحلقة 18 - دورة حياة المكون واستخدام useEffect بشكل سليم",
        "duration": "13 دقائق",
        "order": 18,
        "videoId": ""
      },
      {
        "id": "react-js-L19",
        "courseId": "react-js",
        "title": "الحلقة 19 - دورة حياة المكون واستخدام useEffect بشكل سليم",
        "duration": "11 دقائق",
        "order": 19,
        "videoId": ""
      },
      {
        "id": "react-js-L20",
        "courseId": "react-js",
        "title": "الحلقة 20 - دورة حياة المكون واستخدام useEffect بشكل سليم",
        "duration": "9 دقائق",
        "order": 20,
        "videoId": ""
      },
      {
        "id": "react-js-L21",
        "courseId": "react-js",
        "title": "الحلقة 21 - معالجة الأحداث والنماذج وتطبيقات الـ Lists والـ Conditional Rendering",
        "duration": "8 دقائق",
        "order": 21,
        "videoId": ""
      },
      {
        "id": "react-js-L22",
        "courseId": "react-js",
        "title": "الحلقة 22 - معالجة الأحداث والنماذج وتطبيقات الـ Lists والـ Conditional Rendering",
        "duration": "10 دقائق",
        "order": 22,
        "videoId": ""
      },
      {
        "id": "react-js-L23",
        "courseId": "react-js",
        "title": "الحلقة 23 - معالجة الأحداث والنماذج وتطبيقات الـ Lists والـ Conditional Rendering",
        "duration": "11 دقائق",
        "order": 23,
        "videoId": ""
      },
      {
        "id": "react-js-L24",
        "courseId": "react-js",
        "title": "الحلقة 24 - معالجة الأحداث والنماذج وتطبيقات الـ Lists والـ Conditional Rendering",
        "duration": "11 دقائق",
        "order": 24,
        "videoId": ""
      },
      {
        "id": "react-js-L25",
        "courseId": "react-js",
        "title": "الحلقة 25 - ربط Tailwind CSS واستخدام Context API لإدارة الحالة العامة",
        "duration": "12 دقائق",
        "order": 25,
        "videoId": ""
      },
      {
        "id": "react-js-L26",
        "courseId": "react-js",
        "title": "الحلقة 26 - ربط Tailwind CSS واستخدام Context API لإدارة الحالة العامة",
        "duration": "8 دقائق",
        "order": 26,
        "videoId": ""
      },
      {
        "id": "react-js-L27",
        "courseId": "react-js",
        "title": "الحلقة 27 - ربط Tailwind CSS واستخدام Context API لإدارة الحالة العامة",
        "duration": "11 دقائق",
        "order": 27,
        "videoId": ""
      },
      {
        "id": "react-js-L28",
        "courseId": "react-js",
        "title": "الحلقة 28 - الـ React Router وإنشاء الصفحات وجلب البيانات من الـ API وتطبيق عملي شامل",
        "duration": "10 دقائق",
        "order": 28,
        "videoId": ""
      },
      {
        "id": "react-js-L29",
        "courseId": "react-js",
        "title": "الحلقة 29 - الـ React Router وإنشاء الصفحات وجلب البيانات من الـ API وتطبيق عملي شامل",
        "duration": "10 دقائق",
        "order": 29,
        "videoId": ""
      },
      {
        "id": "react-js-L30",
        "courseId": "react-js",
        "title": "الحلقة 30 - الـ React Router وإنشاء الصفحات وجلب البيانات من الـ API وتطبيق عملي شامل",
        "duration": "11 دقائق",
        "order": 30,
        "videoId": ""
      }
    ]
  },
  {
    "id": "python-bootcamp",
    "title": "معسكر بايثون الشامل (Python Bootcamp)",
    "description": "كورس بايثون متكامل لتعلم واحدة من أكثر لغات البرمجة مرونة وقوة، وتأهيلك لمجالات الذكاء الاصطناعي، والويب وتطوير السكربتات.",
    "category": "Back-End & Scripting",
    "year": "2021",
    "duration": "30 ساعة",
    "playlistId": "PLDoPjvoNmBAyE_gei5d18qkfIe-Z8mSry",
    "lessons": [
      {
        "id": "python-bootcamp-L1",
        "courseId": "python-bootcamp",
        "title": "الحلقة 1 - مقدمة بايثون وتثبيت المترجم وبيئة العمل الأولى",
        "duration": "8 دقائق",
        "order": 1,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L2",
        "courseId": "python-bootcamp",
        "title": "الحلقة 2 - مقدمة بايثون وتثبيت المترجم وبيئة العمل الأولى",
        "duration": "12 دقائق",
        "order": 2,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L3",
        "courseId": "python-bootcamp",
        "title": "الحلقة 3 - مقدمة بايثون وتثبيت المترجم وبيئة العمل الأولى",
        "duration": "12 دقائق",
        "order": 3,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L4",
        "courseId": "python-bootcamp",
        "title": "الحلقة 4 - مقدمة بايثون وتثبيت المترجم وبيئة العمل الأولى",
        "duration": "13 دقائق",
        "order": 4,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L5",
        "courseId": "python-bootcamp",
        "title": "الحلقة 5 - مقدمة بايثون وتثبيت المترجم وبيئة العمل الأولى",
        "duration": "14 دقائق",
        "order": 5,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L6",
        "courseId": "python-bootcamp",
        "title": "الحلقة 6 - مقدمة بايثون وتثبيت المترجم وبيئة العمل الأولى",
        "duration": "11 دقائق",
        "order": 6,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L7",
        "courseId": "python-bootcamp",
        "title": "الحلقة 7 - مقدمة بايثون وتثبيت المترجم وبيئة العمل الأولى",
        "duration": "12 دقائق",
        "order": 7,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L8",
        "courseId": "python-bootcamp",
        "title": "الحلقة 8 - مقدمة بايثون وتثبيت المترجم وبيئة العمل الأولى",
        "duration": "10 دقائق",
        "order": 8,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L9",
        "courseId": "python-bootcamp",
        "title": "الحلقة 9 - مقدمة بايثون وتثبيت المترجم وبيئة العمل الأولى",
        "duration": "15 دقائق",
        "order": 9,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L10",
        "courseId": "python-bootcamp",
        "title": "الحلقة 10 - مقدمة بايثون وتثبيت المترجم وبيئة العمل الأولى",
        "duration": "8 دقائق",
        "order": 10,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L11",
        "courseId": "python-bootcamp",
        "title": "الحلقة 11 - المتغيرات، قواعد التسمية، حجز الذاكرة والتعليقات",
        "duration": "8 دقائق",
        "order": 11,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L12",
        "courseId": "python-bootcamp",
        "title": "الحلقة 12 - المتغيرات، قواعد التسمية، حجز الذاكرة والتعليقات",
        "duration": "15 دقائق",
        "order": 12,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L13",
        "courseId": "python-bootcamp",
        "title": "الحلقة 13 - المتغيرات، قواعد التسمية، حجز الذاكرة والتعليقات",
        "duration": "14 دقائق",
        "order": 13,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L14",
        "courseId": "python-bootcamp",
        "title": "الحلقة 14 - المتغيرات، قواعد التسمية، حجز الذاكرة والتعليقات",
        "duration": "10 دقائق",
        "order": 14,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L15",
        "courseId": "python-bootcamp",
        "title": "الحلقة 15 - المتغيرات، قواعد التسمية، حجز الذاكرة والتعليقات",
        "duration": "15 دقائق",
        "order": 15,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L16",
        "courseId": "python-bootcamp",
        "title": "الحلقة 16 - المتغيرات، قواعد التسمية، حجز الذاكرة والتعليقات",
        "duration": "8 دقائق",
        "order": 16,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L17",
        "courseId": "python-bootcamp",
        "title": "الحلقة 17 - المتغيرات، قواعد التسمية، حجز الذاكرة والتعليقات",
        "duration": "10 دقائق",
        "order": 17,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L18",
        "courseId": "python-bootcamp",
        "title": "الحلقة 18 - المتغيرات، قواعد التسمية، حجز الذاكرة والتعليقات",
        "duration": "13 دقائق",
        "order": 18,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L19",
        "courseId": "python-bootcamp",
        "title": "الحلقة 19 - المتغيرات، قواعد التسمية، حجز الذاكرة والتعليقات",
        "duration": "10 دقائق",
        "order": 19,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L20",
        "courseId": "python-bootcamp",
        "title": "الحلقة 20 - المتغيرات، قواعد التسمية، حجز الذاكرة والتعليقات",
        "duration": "9 دقائق",
        "order": 20,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L21",
        "courseId": "python-bootcamp",
        "title": "الحلقة 21 - البيانات النصية والعددية وسلاسل الـ Strings ومعالجتها",
        "duration": "11 دقائق",
        "order": 21,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L22",
        "courseId": "python-bootcamp",
        "title": "الحلقة 22 - البيانات النصية والعددية وسلاسل الـ Strings ومعالجتها",
        "duration": "14 دقائق",
        "order": 22,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L23",
        "courseId": "python-bootcamp",
        "title": "الحلقة 23 - البيانات النصية والعددية وسلاسل الـ Strings ومعالجتها",
        "duration": "11 دقائق",
        "order": 23,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L24",
        "courseId": "python-bootcamp",
        "title": "الحلقة 24 - البيانات النصية والعددية وسلاسل الـ Strings ومعالجتها",
        "duration": "15 دقائق",
        "order": 24,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L25",
        "courseId": "python-bootcamp",
        "title": "الحلقة 25 - البيانات النصية والعددية وسلاسل الـ Strings ومعالجتها",
        "duration": "14 دقائق",
        "order": 25,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L26",
        "courseId": "python-bootcamp",
        "title": "الحلقة 26 - البيانات النصية والعددية وسلاسل الـ Strings ومعالجتها",
        "duration": "14 دقائق",
        "order": 26,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L27",
        "courseId": "python-bootcamp",
        "title": "الحلقة 27 - البيانات النصية والعددية وسلاسل الـ Strings ومعالجتها",
        "duration": "8 دقائق",
        "order": 27,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L28",
        "courseId": "python-bootcamp",
        "title": "الحلقة 28 - البيانات النصية والعددية وسلاسل الـ Strings ومعالجتها",
        "duration": "11 دقائق",
        "order": 28,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L29",
        "courseId": "python-bootcamp",
        "title": "الحلقة 29 - البيانات النصية والعددية وسلاسل الـ Strings ومعالجتها",
        "duration": "13 دقائق",
        "order": 29,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L30",
        "courseId": "python-bootcamp",
        "title": "الحلقة 30 - البيانات النصية والعددية وسلاسل الـ Strings ومعالجتها",
        "duration": "11 دقائق",
        "order": 30,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L31",
        "courseId": "python-bootcamp",
        "title": "الحلقة 31 - البيانات النصية والعددية وسلاسل الـ Strings ومعالجتها",
        "duration": "9 دقائق",
        "order": 31,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L32",
        "courseId": "python-bootcamp",
        "title": "الحلقة 32 - البيانات النصية والعددية وسلاسل الـ Strings ومعالجتها",
        "duration": "12 دقائق",
        "order": 32,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L33",
        "courseId": "python-bootcamp",
        "title": "الحلقة 33 - القوائم Lists والفرق بينها وبين الـ Tuples",
        "duration": "14 دقائق",
        "order": 33,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L34",
        "courseId": "python-bootcamp",
        "title": "الحلقة 34 - القوائم Lists والفرق بينها وبين الـ Tuples",
        "duration": "10 دقائق",
        "order": 34,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L35",
        "courseId": "python-bootcamp",
        "title": "الحلقة 35 - القوائم Lists والفرق بينها وبين الـ Tuples",
        "duration": "14 دقائق",
        "order": 35,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L36",
        "courseId": "python-bootcamp",
        "title": "الحلقة 36 - القوائم Lists والفرق بينها وبين الـ Tuples",
        "duration": "8 دقائق",
        "order": 36,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L37",
        "courseId": "python-bootcamp",
        "title": "الحلقة 37 - القوائم Lists والفرق بينها وبين الـ Tuples",
        "duration": "15 دقائق",
        "order": 37,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L38",
        "courseId": "python-bootcamp",
        "title": "الحلقة 38 - القوائم Lists والفرق بينها وبين الـ Tuples",
        "duration": "12 دقائق",
        "order": 38,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L39",
        "courseId": "python-bootcamp",
        "title": "الحلقة 39 - القوائم Lists والفرق بينها وبين الـ Tuples",
        "duration": "8 دقائق",
        "order": 39,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L40",
        "courseId": "python-bootcamp",
        "title": "الحلقة 40 - القوائم Lists والفرق بينها وبين الـ Tuples",
        "duration": "12 دقائق",
        "order": 40,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L41",
        "courseId": "python-bootcamp",
        "title": "الحلقة 41 - القواميس Dictionaries والمجموعات Sets وإدارة عناصرها",
        "duration": "10 دقائق",
        "order": 41,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L42",
        "courseId": "python-bootcamp",
        "title": "الحلقة 42 - القواميس Dictionaries والمجموعات Sets وإدارة عناصرها",
        "duration": "10 دقائق",
        "order": 42,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L43",
        "courseId": "python-bootcamp",
        "title": "الحلقة 43 - القواميس Dictionaries والمجموعات Sets وإدارة عناصرها",
        "duration": "9 دقائق",
        "order": 43,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L44",
        "courseId": "python-bootcamp",
        "title": "الحلقة 44 - القواميس Dictionaries والمجموعات Sets وإدارة عناصرها",
        "duration": "13 دقائق",
        "order": 44,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L45",
        "courseId": "python-bootcamp",
        "title": "الحلقة 45 - القواميس Dictionaries والمجموعات Sets وإدارة عناصرها",
        "duration": "8 دقائق",
        "order": 45,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L46",
        "courseId": "python-bootcamp",
        "title": "الحلقة 46 - القواميس Dictionaries والمجموعات Sets وإدارة عناصرها",
        "duration": "13 دقائق",
        "order": 46,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L47",
        "courseId": "python-bootcamp",
        "title": "الحلقة 47 - القواميس Dictionaries والمجموعات Sets وإدارة عناصرها",
        "duration": "10 دقائق",
        "order": 47,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L48",
        "courseId": "python-bootcamp",
        "title": "الحلقة 48 - القواميس Dictionaries والمجموعات Sets وإدارة عناصرها",
        "duration": "13 دقائق",
        "order": 48,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L49",
        "courseId": "python-bootcamp",
        "title": "الحلقة 49 - القواميس Dictionaries والمجموعات Sets وإدارة عناصرها",
        "duration": "13 دقائق",
        "order": 49,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L50",
        "courseId": "python-bootcamp",
        "title": "الحلقة 50 - القواميس Dictionaries والمجموعات Sets وإدارة عناصرها",
        "duration": "13 دقائق",
        "order": 50,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L51",
        "courseId": "python-bootcamp",
        "title": "الحلقة 51 - الجمل الشرطية والتحكم بمسارات التنفيذ وتعدد الشروط",
        "duration": "8 دقائق",
        "order": 51,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L52",
        "courseId": "python-bootcamp",
        "title": "الحلقة 52 - الجمل الشرطية والتحكم بمسارات التنفيذ وتعدد الشروط",
        "duration": "8 دقائق",
        "order": 52,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L53",
        "courseId": "python-bootcamp",
        "title": "الحلقة 53 - الجمل الشرطية والتحكم بمسارات التنفيذ وتعدد الشروط",
        "duration": "15 دقائق",
        "order": 53,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L54",
        "courseId": "python-bootcamp",
        "title": "الحلقة 54 - الجمل الشرطية والتحكم بمسارات التنفيذ وتعدد الشروط",
        "duration": "8 دقائق",
        "order": 54,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L55",
        "courseId": "python-bootcamp",
        "title": "الحلقة 55 - الجمل الشرطية والتحكم بمسارات التنفيذ وتعدد الشروط",
        "duration": "8 دقائق",
        "order": 55,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L56",
        "courseId": "python-bootcamp",
        "title": "الحلقة 56 - الجمل الشرطية والتحكم بمسارات التنفيذ وتعدد الشروط",
        "duration": "9 دقائق",
        "order": 56,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L57",
        "courseId": "python-bootcamp",
        "title": "الحلقة 57 - الجمل الشرطية والتحكم بمسارات التنفيذ وتعدد الشروط",
        "duration": "13 دقائق",
        "order": 57,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L58",
        "courseId": "python-bootcamp",
        "title": "الحلقة 58 - الجمل الشرطية والتحكم بمسارات التنفيذ وتعدد الشروط",
        "duration": "10 دقائق",
        "order": 58,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L59",
        "courseId": "python-bootcamp",
        "title": "الحلقة 59 - الجمل الشرطية والتحكم بمسارات التنفيذ وتعدد الشروط",
        "duration": "11 دقائق",
        "order": 59,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L60",
        "courseId": "python-bootcamp",
        "title": "الحلقة 60 - الجمل الشرطية والتحكم بمسارات التنفيذ وتعدد الشروط",
        "duration": "14 دقائق",
        "order": 60,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L61",
        "courseId": "python-bootcamp",
        "title": "الحلقة 61 - الحلقات التكرارية Loops (For & While) واستخدام المدى Range",
        "duration": "10 دقائق",
        "order": 61,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L62",
        "courseId": "python-bootcamp",
        "title": "الحلقة 62 - الحلقات التكرارية Loops (For & While) واستخدام المدى Range",
        "duration": "13 دقائق",
        "order": 62,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L63",
        "courseId": "python-bootcamp",
        "title": "الحلقة 63 - الحلقات التكرارية Loops (For & While) واستخدام المدى Range",
        "duration": "13 دقائق",
        "order": 63,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L64",
        "courseId": "python-bootcamp",
        "title": "الحلقة 64 - الحلقات التكرارية Loops (For & While) واستخدام المدى Range",
        "duration": "8 دقائق",
        "order": 64,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L65",
        "courseId": "python-bootcamp",
        "title": "الحلقة 65 - الحلقات التكرارية Loops (For & While) واستخدام المدى Range",
        "duration": "11 دقائق",
        "order": 65,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L66",
        "courseId": "python-bootcamp",
        "title": "الحلقة 66 - الحلقات التكرارية Loops (For & While) واستخدام المدى Range",
        "duration": "10 دقائق",
        "order": 66,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L67",
        "courseId": "python-bootcamp",
        "title": "الحلقة 67 - الحلقات التكرارية Loops (For & While) واستخدام المدى Range",
        "duration": "15 دقائق",
        "order": 67,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L68",
        "courseId": "python-bootcamp",
        "title": "الحلقة 68 - الحلقات التكرارية Loops (For & While) واستخدام المدى Range",
        "duration": "12 دقائق",
        "order": 68,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L69",
        "courseId": "python-bootcamp",
        "title": "الحلقة 69 - الحلقات التكرارية Loops (For & While) واستخدام المدى Range",
        "duration": "14 دقائق",
        "order": 69,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L70",
        "courseId": "python-bootcamp",
        "title": "الحلقة 70 - الحلقات التكرارية Loops (For & While) واستخدام المدى Range",
        "duration": "13 دقائق",
        "order": 70,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L71",
        "courseId": "python-bootcamp",
        "title": "الحلقة 71 - الدوال البرمجية Functions والبارامترات والـ Lambda Functions",
        "duration": "9 دقائق",
        "order": 71,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L72",
        "courseId": "python-bootcamp",
        "title": "الحلقة 72 - الدوال البرمجية Functions والبارامترات والـ Lambda Functions",
        "duration": "12 دقائق",
        "order": 72,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L73",
        "courseId": "python-bootcamp",
        "title": "الحلقة 73 - الدوال البرمجية Functions والبارامترات والـ Lambda Functions",
        "duration": "12 دقائق",
        "order": 73,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L74",
        "courseId": "python-bootcamp",
        "title": "الحلقة 74 - الدوال البرمجية Functions والبارامترات والـ Lambda Functions",
        "duration": "15 دقائق",
        "order": 74,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L75",
        "courseId": "python-bootcamp",
        "title": "الحلقة 75 - الدوال البرمجية Functions والبارامترات والـ Lambda Functions",
        "duration": "11 دقائق",
        "order": 75,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L76",
        "courseId": "python-bootcamp",
        "title": "الحلقة 76 - الدوال البرمجية Functions والبارامترات والـ Lambda Functions",
        "duration": "15 دقائق",
        "order": 76,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L77",
        "courseId": "python-bootcamp",
        "title": "الحلقة 77 - الدوال البرمجية Functions والبارامترات والـ Lambda Functions",
        "duration": "10 دقائق",
        "order": 77,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L78",
        "courseId": "python-bootcamp",
        "title": "الحلقة 78 - الدوال البرمجية Functions والبارامترات والـ Lambda Functions",
        "duration": "10 دقائق",
        "order": 78,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L79",
        "courseId": "python-bootcamp",
        "title": "الحلقة 79 - الدوال البرمجية Functions والبارامترات والـ Lambda Functions",
        "duration": "8 دقائق",
        "order": 79,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L80",
        "courseId": "python-bootcamp",
        "title": "الحلقة 80 - الدوال البرمجية Functions والبارامترات والـ Lambda Functions",
        "duration": "13 دقائق",
        "order": 80,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L81",
        "courseId": "python-bootcamp",
        "title": "الحلقة 81 - الدوال البرمجية Functions والبارامترات والـ Lambda Functions",
        "duration": "14 دقائق",
        "order": 81,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L82",
        "courseId": "python-bootcamp",
        "title": "الحلقة 82 - الدوال البرمجية Functions والبارامترات والـ Lambda Functions",
        "duration": "15 دقائق",
        "order": 82,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L83",
        "courseId": "python-bootcamp",
        "title": "الحلقة 83 - الدوال البرمجية Functions والبارامترات والـ Lambda Functions",
        "duration": "11 دقائق",
        "order": 83,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L84",
        "courseId": "python-bootcamp",
        "title": "الحلقة 84 - الدوال البرمجية Functions والبارامترات والـ Lambda Functions",
        "duration": "9 دقائق",
        "order": 84,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L85",
        "courseId": "python-bootcamp",
        "title": "الحلقة 85 - الدوال البرمجية Functions والبارامترات والـ Lambda Functions",
        "duration": "9 دقائق",
        "order": 85,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L86",
        "courseId": "python-bootcamp",
        "title": "الحلقة 86 - إعداد وصيانة وحزم الملفات والمجلدات عبر الـ OS",
        "duration": "10 دقائق",
        "order": 86,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L87",
        "courseId": "python-bootcamp",
        "title": "الحلقة 87 - إعداد وصيانة وحزم الملفات والمجلدات عبر الـ OS",
        "duration": "13 دقائق",
        "order": 87,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L88",
        "courseId": "python-bootcamp",
        "title": "الحلقة 88 - إعداد وصيانة وحزم الملفات والمجلدات عبر الـ OS",
        "duration": "8 دقائق",
        "order": 88,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L89",
        "courseId": "python-bootcamp",
        "title": "الحلقة 89 - إعداد وصيانة وحزم الملفات والمجلدات عبر الـ OS",
        "duration": "15 دقائق",
        "order": 89,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L90",
        "courseId": "python-bootcamp",
        "title": "الحلقة 90 - إعداد وصيانة وحزم الملفات والمجلدات عبر الـ OS",
        "duration": "8 دقائق",
        "order": 90,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L91",
        "courseId": "python-bootcamp",
        "title": "الحلقة 91 - إعداد وصيانة وحزم الملفات والمجلدات عبر الـ OS",
        "duration": "15 دقائق",
        "order": 91,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L92",
        "courseId": "python-bootcamp",
        "title": "الحلقة 92 - إعداد وصيانة وحزم الملفات والمجلدات عبر الـ OS",
        "duration": "14 دقائق",
        "order": 92,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L93",
        "courseId": "python-bootcamp",
        "title": "الحلقة 93 - إعداد وصيانة وحزم الملفات والمجلدات عبر الـ OS",
        "duration": "9 دقائق",
        "order": 93,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L94",
        "courseId": "python-bootcamp",
        "title": "الحلقة 94 - إعداد وصيانة وحزم الملفات والمجلدات عبر الـ OS",
        "duration": "10 دقائق",
        "order": 94,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L95",
        "courseId": "python-bootcamp",
        "title": "الحلقة 95 - إعداد وصيانة وحزم الملفات والمجلدات عبر الـ OS",
        "duration": "11 دقائق",
        "order": 95,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L96",
        "courseId": "python-bootcamp",
        "title": "الحلقة 96 - البرمجة كائنية التوجه OOP في بايثون وبناء الكلاسات والوراثة",
        "duration": "11 دقائق",
        "order": 96,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L97",
        "courseId": "python-bootcamp",
        "title": "الحلقة 97 - البرمجة كائنية التوجه OOP في بايثون وبناء الكلاسات والوراثة",
        "duration": "8 دقائق",
        "order": 97,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L98",
        "courseId": "python-bootcamp",
        "title": "الحلقة 98 - البرمجة كائنية التوجه OOP في بايثون وبناء الكلاسات والوراثة",
        "duration": "12 دقائق",
        "order": 98,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L99",
        "courseId": "python-bootcamp",
        "title": "الحلقة 99 - البرمجة كائنية التوجه OOP في بايثون وبناء الكلاسات والوراثة",
        "duration": "13 دقائق",
        "order": 99,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L100",
        "courseId": "python-bootcamp",
        "title": "الحلقة 100 - البرمجة كائنية التوجه OOP في بايثون وبناء الكلاسات والوراثة",
        "duration": "15 دقائق",
        "order": 100,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L101",
        "courseId": "python-bootcamp",
        "title": "الحلقة 101 - البرمجة كائنية التوجه OOP في بايثون وبناء الكلاسات والوراثة",
        "duration": "10 دقائق",
        "order": 101,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L102",
        "courseId": "python-bootcamp",
        "title": "الحلقة 102 - البرمجة كائنية التوجه OOP في بايثون وبناء الكلاسات والوراثة",
        "duration": "8 دقائق",
        "order": 102,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L103",
        "courseId": "python-bootcamp",
        "title": "الحلقة 103 - البرمجة كائنية التوجه OOP في بايثون وبناء الكلاسات والوراثة",
        "duration": "15 دقائق",
        "order": 103,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L104",
        "courseId": "python-bootcamp",
        "title": "الحلقة 104 - البرمجة كائنية التوجه OOP في بايثون وبناء الكلاسات والوراثة",
        "duration": "13 دقائق",
        "order": 104,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L105",
        "courseId": "python-bootcamp",
        "title": "الحلقة 105 - البرمجة كائنية التوجه OOP في بايثون وبناء الكلاسات والوراثة",
        "duration": "10 دقائق",
        "order": 105,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L106",
        "courseId": "python-bootcamp",
        "title": "الحلقة 106 - البرمجة كائنية التوجه OOP في بايثون وبناء الكلاسات والوراثة",
        "duration": "15 دقائق",
        "order": 106,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L107",
        "courseId": "python-bootcamp",
        "title": "الحلقة 107 - البرمجة كائنية التوجه OOP في بايثون وبناء الكلاسات والوراثة",
        "duration": "12 دقائق",
        "order": 107,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L108",
        "courseId": "python-bootcamp",
        "title": "الحلقة 108 - البرمجة كائنية التوجه OOP في بايثون وبناء الكلاسات والوراثة",
        "duration": "10 دقائق",
        "order": 108,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L109",
        "courseId": "python-bootcamp",
        "title": "الحلقة 109 - البرمجة كائنية التوجه OOP في بايثون وبناء الكلاسات والوراثة",
        "duration": "11 دقائق",
        "order": 109,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L110",
        "courseId": "python-bootcamp",
        "title": "الحلقة 110 - البرمجة كائنية التوجه OOP في بايثون وبناء الكلاسات والوراثة",
        "duration": "11 دقائق",
        "order": 110,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L111",
        "courseId": "python-bootcamp",
        "title": "الحلقة 111 - إدارة الاستثناءات والأخطاء Try, Except وكتابة كود نظيف",
        "duration": "14 دقائق",
        "order": 111,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L112",
        "courseId": "python-bootcamp",
        "title": "الحلقة 112 - إدارة الاستثناءات والأخطاء Try, Except وكتابة كود نظيف",
        "duration": "12 دقائق",
        "order": 112,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L113",
        "courseId": "python-bootcamp",
        "title": "الحلقة 113 - إدارة الاستثناءات والأخطاء Try, Except وكتابة كود نظيف",
        "duration": "15 دقائق",
        "order": 113,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L114",
        "courseId": "python-bootcamp",
        "title": "الحلقة 114 - إدارة الاستثناءات والأخطاء Try, Except وكتابة كود نظيف",
        "duration": "9 دقائق",
        "order": 114,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L115",
        "courseId": "python-bootcamp",
        "title": "الحلقة 115 - إدارة الاستثناءات والأخطاء Try, Except وكتابة كود نظيف",
        "duration": "9 دقائق",
        "order": 115,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L116",
        "courseId": "python-bootcamp",
        "title": "الحلقة 116 - إدارة الاستثناءات والأخطاء Try, Except وكتابة كود نظيف",
        "duration": "8 دقائق",
        "order": 116,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L117",
        "courseId": "python-bootcamp",
        "title": "الحلقة 117 - إدارة الاستثناءات والأخطاء Try, Except وكتابة كود نظيف",
        "duration": "15 دقائق",
        "order": 117,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L118",
        "courseId": "python-bootcamp",
        "title": "الحلقة 118 - إدارة الاستثناءات والأخطاء Try, Except وكتابة كود نظيف",
        "duration": "11 دقائق",
        "order": 118,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L119",
        "courseId": "python-bootcamp",
        "title": "الحلقة 119 - إدارة الاستثناءات والأخطاء Try, Except وكتابة كود نظيف",
        "duration": "12 دقائق",
        "order": 119,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L120",
        "courseId": "python-bootcamp",
        "title": "الحلقة 120 - إدارة الاستثناءات والأخطاء Try, Except وكتابة كود نظيف",
        "duration": "12 دقائق",
        "order": 120,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L121",
        "courseId": "python-bootcamp",
        "title": "الحلقة 121 - معالجة قواعد البيانات وقراءة ملفات CSV, JSON, XML",
        "duration": "13 دقائق",
        "order": 121,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L122",
        "courseId": "python-bootcamp",
        "title": "الحلقة 122 - معالجة قواعد البيانات وقراءة ملفات CSV, JSON, XML",
        "duration": "8 دقائق",
        "order": 122,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L123",
        "courseId": "python-bootcamp",
        "title": "الحلقة 123 - معالجة قواعد البيانات وقراءة ملفات CSV, JSON, XML",
        "duration": "11 دقائق",
        "order": 123,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L124",
        "courseId": "python-bootcamp",
        "title": "الحلقة 124 - معالجة قواعد البيانات وقراءة ملفات CSV, JSON, XML",
        "duration": "8 دقائق",
        "order": 124,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L125",
        "courseId": "python-bootcamp",
        "title": "الحلقة 125 - معالجة قواعد البيانات وقراءة ملفات CSV, JSON, XML",
        "duration": "15 دقائق",
        "order": 125,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L126",
        "courseId": "python-bootcamp",
        "title": "الحلقة 126 - معالجة قواعد البيانات وقراءة ملفات CSV, JSON, XML",
        "duration": "8 دقائق",
        "order": 126,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L127",
        "courseId": "python-bootcamp",
        "title": "الحلقة 127 - معالجة قواعد البيانات وقراءة ملفات CSV, JSON, XML",
        "duration": "11 دقائق",
        "order": 127,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L128",
        "courseId": "python-bootcamp",
        "title": "الحلقة 128 - معالجة قواعد البيانات وقراءة ملفات CSV, JSON, XML",
        "duration": "14 دقائق",
        "order": 128,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L129",
        "courseId": "python-bootcamp",
        "title": "الحلقة 129 - معالجة قواعد البيانات وقراءة ملفات CSV, JSON, XML",
        "duration": "10 دقائق",
        "order": 129,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L130",
        "courseId": "python-bootcamp",
        "title": "الحلقة 130 - معالجة قواعد البيانات وقراءة ملفات CSV, JSON, XML",
        "duration": "10 دقائق",
        "order": 130,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L131",
        "courseId": "python-bootcamp",
        "title": "الحلقة 131 - معالجة قواعد البيانات وقراءة ملفات CSV, JSON, XML",
        "duration": "9 دقائق",
        "order": 131,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L132",
        "courseId": "python-bootcamp",
        "title": "الحلقة 132 - معالجة قواعد البيانات وقراءة ملفات CSV, JSON, XML",
        "duration": "9 دقائق",
        "order": 132,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L133",
        "courseId": "python-bootcamp",
        "title": "الحلقة 133 - معالجة قواعد البيانات وقراءة ملفات CSV, JSON, XML",
        "duration": "10 دقائق",
        "order": 133,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L134",
        "courseId": "python-bootcamp",
        "title": "الحلقة 134 - معالجة قواعد البيانات وقراءة ملفات CSV, JSON, XML",
        "duration": "13 دقائق",
        "order": 134,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L135",
        "courseId": "python-bootcamp",
        "title": "الحلقة 135 - معالجة قواعد البيانات وقراءة ملفات CSV, JSON, XML",
        "duration": "11 دقائق",
        "order": 135,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L136",
        "courseId": "python-bootcamp",
        "title": "الحلقة 136 - تطبيقات عملية متقدمة وبناء سكربتات لتسهيل العمل اليومي",
        "duration": "15 دقائق",
        "order": 136,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L137",
        "courseId": "python-bootcamp",
        "title": "الحلقة 137 - تطبيقات عملية متقدمة وبناء سكربتات لتسهيل العمل اليومي",
        "duration": "8 دقائق",
        "order": 137,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L138",
        "courseId": "python-bootcamp",
        "title": "الحلقة 138 - تطبيقات عملية متقدمة وبناء سكربتات لتسهيل العمل اليومي",
        "duration": "13 دقائق",
        "order": 138,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L139",
        "courseId": "python-bootcamp",
        "title": "الحلقة 139 - تطبيقات عملية متقدمة وبناء سكربتات لتسهيل العمل اليومي",
        "duration": "13 دقائق",
        "order": 139,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L140",
        "courseId": "python-bootcamp",
        "title": "الحلقة 140 - تطبيقات عملية متقدمة وبناء سكربتات لتسهيل العمل اليومي",
        "duration": "14 دقائق",
        "order": 140,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L141",
        "courseId": "python-bootcamp",
        "title": "الحلقة 141 - تطبيقات عملية متقدمة وبناء سكربتات لتسهيل العمل اليومي",
        "duration": "12 دقائق",
        "order": 141,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L142",
        "courseId": "python-bootcamp",
        "title": "الحلقة 142 - تطبيقات عملية متقدمة وبناء سكربتات لتسهيل العمل اليومي",
        "duration": "14 دقائق",
        "order": 142,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L143",
        "courseId": "python-bootcamp",
        "title": "الحلقة 143 - تطبيقات عملية متقدمة وبناء سكربتات لتسهيل العمل اليومي",
        "duration": "11 دقائق",
        "order": 143,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L144",
        "courseId": "python-bootcamp",
        "title": "الحلقة 144 - تطبيقات عملية متقدمة وبناء سكربتات لتسهيل العمل اليومي",
        "duration": "15 دقائق",
        "order": 144,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L145",
        "courseId": "python-bootcamp",
        "title": "الحلقة 145 - تطبيقات عملية متقدمة وبناء سكربتات لتسهيل العمل اليومي",
        "duration": "14 دقائق",
        "order": 145,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L146",
        "courseId": "python-bootcamp",
        "title": "الحلقة 146 - تطبيقات عملية متقدمة وبناء سكربتات لتسهيل العمل اليومي",
        "duration": "8 دقائق",
        "order": 146,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L147",
        "courseId": "python-bootcamp",
        "title": "الحلقة 147 - تطبيقات عملية متقدمة وبناء سكربتات لتسهيل العمل اليومي",
        "duration": "12 دقائق",
        "order": 147,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L148",
        "courseId": "python-bootcamp",
        "title": "الحلقة 148 - تطبيقات عملية متقدمة وبناء سكربتات لتسهيل العمل اليومي",
        "duration": "14 دقائق",
        "order": 148,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L149",
        "courseId": "python-bootcamp",
        "title": "الحلقة 149 - تطبيقات عملية متقدمة وبناء سكربتات لتسهيل العمل اليومي",
        "duration": "13 دقائق",
        "order": 149,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L150",
        "courseId": "python-bootcamp",
        "title": "الحلقة 150 - تطبيقات عملية متقدمة وبناء سكربتات لتسهيل العمل اليومي",
        "duration": "15 دقائق",
        "order": 150,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L151",
        "courseId": "python-bootcamp",
        "title": "الحلقة 151 - تطبيقات عملية متقدمة وبناء سكربتات لتسهيل العمل اليومي",
        "duration": "10 دقائق",
        "order": 151,
        "videoId": ""
      },
      {
        "id": "python-bootcamp-L152",
        "courseId": "python-bootcamp",
        "title": "الحلقة 152 - تطبيقات عملية متقدمة وبناء سكربتات لتسهيل العمل اليومي",
        "duration": "9 دقائق",
        "order": 152,
        "videoId": ""
      }
    ]
  },
  {
    "id": "php-mysql",
    "title": "كورس تطوير الويب المتكامل PHP & MySQL",
    "description": "كورس متميز لبناء خلفية المواقع (Back-End) والتعامل مع قواعد البيانات وتأمين النماذج وبناء أنظمة تشغيل حقيقية للمواقع.",
    "category": "Back-End",
    "year": "2021",
    "duration": "32 ساعة",
    "playlistId": "PLDoPjvoNmBAzH72MTP7V0yA3eB1V47m9f",
    "lessons": [
      {
        "id": "php-mysql-L1",
        "courseId": "php-mysql",
        "title": "الحلقة 1 - مقدمة وتثبيت السيرفر المحلي XAMPP وتشغيل أول ملف PHP",
        "duration": "13 دقائق",
        "order": 1,
        "videoId": ""
      },
      {
        "id": "php-mysql-L2",
        "courseId": "php-mysql",
        "title": "الحلقة 2 - مقدمة وتثبيت السيرفر المحلي XAMPP وتشغيل أول ملف PHP",
        "duration": "8 دقائق",
        "order": 2,
        "videoId": ""
      },
      {
        "id": "php-mysql-L3",
        "courseId": "php-mysql",
        "title": "الحلقة 3 - مقدمة وتثبيت السيرفر المحلي XAMPP وتشغيل أول ملف PHP",
        "duration": "11 دقائق",
        "order": 3,
        "videoId": ""
      },
      {
        "id": "php-mysql-L4",
        "courseId": "php-mysql",
        "title": "الحلقة 4 - مقدمة وتثبيت السيرفر المحلي XAMPP وتشغيل أول ملف PHP",
        "duration": "15 دقائق",
        "order": 4,
        "videoId": ""
      },
      {
        "id": "php-mysql-L5",
        "courseId": "php-mysql",
        "title": "الحلقة 5 - مقدمة وتثبيت السيرفر المحلي XAMPP وتشغيل أول ملف PHP",
        "duration": "9 دقائق",
        "order": 5,
        "videoId": ""
      },
      {
        "id": "php-mysql-L6",
        "courseId": "php-mysql",
        "title": "الحلقة 6 - مقدمة وتثبيت السيرفر المحلي XAMPP وتشغيل أول ملف PHP",
        "duration": "13 دقائق",
        "order": 6,
        "videoId": ""
      },
      {
        "id": "php-mysql-L7",
        "courseId": "php-mysql",
        "title": "الحلقة 7 - مقدمة وتثبيت السيرفر المحلي XAMPP وتشغيل أول ملف PHP",
        "duration": "10 دقائق",
        "order": 7,
        "videoId": ""
      },
      {
        "id": "php-mysql-L8",
        "courseId": "php-mysql",
        "title": "الحلقة 8 - مقدمة وتثبيت السيرفر المحلي XAMPP وتشغيل أول ملف PHP",
        "duration": "13 دقائق",
        "order": 8,
        "videoId": ""
      },
      {
        "id": "php-mysql-L9",
        "courseId": "php-mysql",
        "title": "الحلقة 9 - مقدمة وتثبيت السيرفر المحلي XAMPP وتشغيل أول ملف PHP",
        "duration": "8 دقائق",
        "order": 9,
        "videoId": ""
      },
      {
        "id": "php-mysql-L10",
        "courseId": "php-mysql",
        "title": "الحلقة 10 - مقدمة وتثبيت السيرفر المحلي XAMPP وتشغيل أول ملف PHP",
        "duration": "15 دقائق",
        "order": 10,
        "videoId": ""
      },
      {
        "id": "php-mysql-L11",
        "courseId": "php-mysql",
        "title": "الحلقة 11 - المتغيرات والثوابت وصياغة الكود وطباعة البيانات",
        "duration": "9 دقائق",
        "order": 11,
        "videoId": ""
      },
      {
        "id": "php-mysql-L12",
        "courseId": "php-mysql",
        "title": "الحلقة 12 - المتغيرات والثوابت وصياغة الكود وطباعة البيانات",
        "duration": "14 دقائق",
        "order": 12,
        "videoId": ""
      },
      {
        "id": "php-mysql-L13",
        "courseId": "php-mysql",
        "title": "الحلقة 13 - المتغيرات والثوابت وصياغة الكود وطباعة البيانات",
        "duration": "12 دقائق",
        "order": 13,
        "videoId": ""
      },
      {
        "id": "php-mysql-L14",
        "courseId": "php-mysql",
        "title": "الحلقة 14 - المتغيرات والثوابت وصياغة الكود وطباعة البيانات",
        "duration": "15 دقائق",
        "order": 14,
        "videoId": ""
      },
      {
        "id": "php-mysql-L15",
        "courseId": "php-mysql",
        "title": "الحلقة 15 - المتغيرات والثوابت وصياغة الكود وطباعة البيانات",
        "duration": "12 دقائق",
        "order": 15,
        "videoId": ""
      },
      {
        "id": "php-mysql-L16",
        "courseId": "php-mysql",
        "title": "الحلقة 16 - المتغيرات والثوابت وصياغة الكود وطباعة البيانات",
        "duration": "10 دقائق",
        "order": 16,
        "videoId": ""
      },
      {
        "id": "php-mysql-L17",
        "courseId": "php-mysql",
        "title": "الحلقة 17 - المتغيرات والثوابت وصياغة الكود وطباعة البيانات",
        "duration": "10 دقائق",
        "order": 17,
        "videoId": ""
      },
      {
        "id": "php-mysql-L18",
        "courseId": "php-mysql",
        "title": "الحلقة 18 - المتغيرات والثوابت وصياغة الكود وطباعة البيانات",
        "duration": "14 دقائق",
        "order": 18,
        "videoId": ""
      },
      {
        "id": "php-mysql-L19",
        "courseId": "php-mysql",
        "title": "الحلقة 19 - المتغيرات والثوابت وصياغة الكود وطباعة البيانات",
        "duration": "15 دقائق",
        "order": 19,
        "videoId": ""
      },
      {
        "id": "php-mysql-L20",
        "courseId": "php-mysql",
        "title": "الحلقة 20 - المتغيرات والثوابت وصياغة الكود وطباعة البيانات",
        "duration": "8 دقائق",
        "order": 20,
        "videoId": ""
      },
      {
        "id": "php-mysql-L21",
        "courseId": "php-mysql",
        "title": "الحلقة 21 - أنواع البيانات والعمليات الرياضية والمنطقية والدمج النصي",
        "duration": "9 دقائق",
        "order": 21,
        "videoId": ""
      },
      {
        "id": "php-mysql-L22",
        "courseId": "php-mysql",
        "title": "الحلقة 22 - أنواع البيانات والعمليات الرياضية والمنطقية والدمج النصي",
        "duration": "12 دقائق",
        "order": 22,
        "videoId": ""
      },
      {
        "id": "php-mysql-L23",
        "courseId": "php-mysql",
        "title": "الحلقة 23 - أنواع البيانات والعمليات الرياضية والمنطقية والدمج النصي",
        "duration": "13 دقائق",
        "order": 23,
        "videoId": ""
      },
      {
        "id": "php-mysql-L24",
        "courseId": "php-mysql",
        "title": "الحلقة 24 - أنواع البيانات والعمليات الرياضية والمنطقية والدمج النصي",
        "duration": "10 دقائق",
        "order": 24,
        "videoId": ""
      },
      {
        "id": "php-mysql-L25",
        "courseId": "php-mysql",
        "title": "الحلقة 25 - أنواع البيانات والعمليات الرياضية والمنطقية والدمج النصي",
        "duration": "13 دقائق",
        "order": 25,
        "videoId": ""
      },
      {
        "id": "php-mysql-L26",
        "courseId": "php-mysql",
        "title": "الحلقة 26 - أنواع البيانات والعمليات الرياضية والمنطقية والدمج النصي",
        "duration": "14 دقائق",
        "order": 26,
        "videoId": ""
      },
      {
        "id": "php-mysql-L27",
        "courseId": "php-mysql",
        "title": "الحلقة 27 - أنواع البيانات والعمليات الرياضية والمنطقية والدمج النصي",
        "duration": "11 دقائق",
        "order": 27,
        "videoId": ""
      },
      {
        "id": "php-mysql-L28",
        "courseId": "php-mysql",
        "title": "الحلقة 28 - أنواع البيانات والعمليات الرياضية والمنطقية والدمج النصي",
        "duration": "8 دقائق",
        "order": 28,
        "videoId": ""
      },
      {
        "id": "php-mysql-L29",
        "courseId": "php-mysql",
        "title": "الحلقة 29 - أنواع البيانات والعمليات الرياضية والمنطقية والدمج النصي",
        "duration": "10 دقائق",
        "order": 29,
        "videoId": ""
      },
      {
        "id": "php-mysql-L30",
        "courseId": "php-mysql",
        "title": "الحلقة 30 - أنواع البيانات والعمليات الرياضية والمنطقية والدمج النصي",
        "duration": "10 دقائق",
        "order": 30,
        "videoId": ""
      },
      {
        "id": "php-mysql-L31",
        "courseId": "php-mysql",
        "title": "الحلقة 31 - الجمل الشرطية والتفرع وحالات الـ Switch والمقارنات",
        "duration": "10 دقائق",
        "order": 31,
        "videoId": ""
      },
      {
        "id": "php-mysql-L32",
        "courseId": "php-mysql",
        "title": "الحلقة 32 - الجمل الشرطية والتفرع وحالات الـ Switch والمقارنات",
        "duration": "8 دقائق",
        "order": 32,
        "videoId": ""
      },
      {
        "id": "php-mysql-L33",
        "courseId": "php-mysql",
        "title": "الحلقة 33 - الجمل الشرطية والتفرع وحالات الـ Switch والمقارنات",
        "duration": "11 دقائق",
        "order": 33,
        "videoId": ""
      },
      {
        "id": "php-mysql-L34",
        "courseId": "php-mysql",
        "title": "الحلقة 34 - الجمل الشرطية والتفرع وحالات الـ Switch والمقارنات",
        "duration": "9 دقائق",
        "order": 34,
        "videoId": ""
      },
      {
        "id": "php-mysql-L35",
        "courseId": "php-mysql",
        "title": "الحلقة 35 - الجمل الشرطية والتفرع وحالات الـ Switch والمقارنات",
        "duration": "11 دقائق",
        "order": 35,
        "videoId": ""
      },
      {
        "id": "php-mysql-L36",
        "courseId": "php-mysql",
        "title": "الحلقة 36 - الجمل الشرطية والتفرع وحالات الـ Switch والمقارنات",
        "duration": "9 دقائق",
        "order": 36,
        "videoId": ""
      },
      {
        "id": "php-mysql-L37",
        "courseId": "php-mysql",
        "title": "الحلقة 37 - الجمل الشرطية والتفرع وحالات الـ Switch والمقارنات",
        "duration": "14 دقائق",
        "order": 37,
        "videoId": ""
      },
      {
        "id": "php-mysql-L38",
        "courseId": "php-mysql",
        "title": "الحلقة 38 - الجمل الشرطية والتفرع وحالات الـ Switch والمقارنات",
        "duration": "10 دقائق",
        "order": 38,
        "videoId": ""
      },
      {
        "id": "php-mysql-L39",
        "courseId": "php-mysql",
        "title": "الحلقة 39 - الجمل الشرطية والتفرع وحالات الـ Switch والمقارنات",
        "duration": "11 دقائق",
        "order": 39,
        "videoId": ""
      },
      {
        "id": "php-mysql-L40",
        "courseId": "php-mysql",
        "title": "الحلقة 40 - الجمل الشرطية والتفرع وحالات الـ Switch والمقارنات",
        "duration": "12 دقائق",
        "order": 40,
        "videoId": ""
      },
      {
        "id": "php-mysql-L41",
        "courseId": "php-mysql",
        "title": "الحلقة 41 - الحلقات التكرارية Loops وإخراج البيانات على شكل هياكل",
        "duration": "13 دقائق",
        "order": 41,
        "videoId": ""
      },
      {
        "id": "php-mysql-L42",
        "courseId": "php-mysql",
        "title": "الحلقة 42 - الحلقات التكرارية Loops وإخراج البيانات على شكل هياكل",
        "duration": "8 دقائق",
        "order": 42,
        "videoId": ""
      },
      {
        "id": "php-mysql-L43",
        "courseId": "php-mysql",
        "title": "الحلقة 43 - الحلقات التكرارية Loops وإخراج البيانات على شكل هياكل",
        "duration": "15 دقائق",
        "order": 43,
        "videoId": ""
      },
      {
        "id": "php-mysql-L44",
        "courseId": "php-mysql",
        "title": "الحلقة 44 - الحلقات التكرارية Loops وإخراج البيانات على شكل هياكل",
        "duration": "8 دقائق",
        "order": 44,
        "videoId": ""
      },
      {
        "id": "php-mysql-L45",
        "courseId": "php-mysql",
        "title": "الحلقة 45 - الحلقات التكرارية Loops وإخراج البيانات على شكل هياكل",
        "duration": "10 دقائق",
        "order": 45,
        "videoId": ""
      },
      {
        "id": "php-mysql-L46",
        "courseId": "php-mysql",
        "title": "الحلقة 46 - الحلقات التكرارية Loops وإخراج البيانات على شكل هياكل",
        "duration": "14 دقائق",
        "order": 46,
        "videoId": ""
      },
      {
        "id": "php-mysql-L47",
        "courseId": "php-mysql",
        "title": "الحلقة 47 - الحلقات التكرارية Loops وإخراج البيانات على شكل هياكل",
        "duration": "15 دقائق",
        "order": 47,
        "videoId": ""
      },
      {
        "id": "php-mysql-L48",
        "courseId": "php-mysql",
        "title": "الحلقة 48 - الحلقات التكرارية Loops وإخراج البيانات على شكل هياكل",
        "duration": "10 دقائق",
        "order": 48,
        "videoId": ""
      },
      {
        "id": "php-mysql-L49",
        "courseId": "php-mysql",
        "title": "الحلقة 49 - الحلقات التكرارية Loops وإخراج البيانات على شكل هياكل",
        "duration": "14 دقائق",
        "order": 49,
        "videoId": ""
      },
      {
        "id": "php-mysql-L50",
        "courseId": "php-mysql",
        "title": "الحلقة 50 - الحلقات التكرارية Loops وإخراج البيانات على شكل هياكل",
        "duration": "12 دقائق",
        "order": 50,
        "videoId": ""
      },
      {
        "id": "php-mysql-L51",
        "courseId": "php-mysql",
        "title": "الحلقة 51 - المصفوفات المتقدمة Associative & Multi-dimensional Arrays",
        "duration": "9 دقائق",
        "order": 51,
        "videoId": ""
      },
      {
        "id": "php-mysql-L52",
        "courseId": "php-mysql",
        "title": "الحلقة 52 - المصفوفات المتقدمة Associative & Multi-dimensional Arrays",
        "duration": "15 دقائق",
        "order": 52,
        "videoId": ""
      },
      {
        "id": "php-mysql-L53",
        "courseId": "php-mysql",
        "title": "الحلقة 53 - المصفوفات المتقدمة Associative & Multi-dimensional Arrays",
        "duration": "14 دقائق",
        "order": 53,
        "videoId": ""
      },
      {
        "id": "php-mysql-L54",
        "courseId": "php-mysql",
        "title": "الحلقة 54 - المصفوفات المتقدمة Associative & Multi-dimensional Arrays",
        "duration": "11 دقائق",
        "order": 54,
        "videoId": ""
      },
      {
        "id": "php-mysql-L55",
        "courseId": "php-mysql",
        "title": "الحلقة 55 - المصفوفات المتقدمة Associative & Multi-dimensional Arrays",
        "duration": "11 دقائق",
        "order": 55,
        "videoId": ""
      },
      {
        "id": "php-mysql-L56",
        "courseId": "php-mysql",
        "title": "الحلقة 56 - المصفوفات المتقدمة Associative & Multi-dimensional Arrays",
        "duration": "12 دقائق",
        "order": 56,
        "videoId": ""
      },
      {
        "id": "php-mysql-L57",
        "courseId": "php-mysql",
        "title": "الحلقة 57 - المصفوفات المتقدمة Associative & Multi-dimensional Arrays",
        "duration": "11 دقائق",
        "order": 57,
        "videoId": ""
      },
      {
        "id": "php-mysql-L58",
        "courseId": "php-mysql",
        "title": "الحلقة 58 - المصفوفات المتقدمة Associative & Multi-dimensional Arrays",
        "duration": "10 دقائق",
        "order": 58,
        "videoId": ""
      },
      {
        "id": "php-mysql-L59",
        "courseId": "php-mysql",
        "title": "الحلقة 59 - المصفوفات المتقدمة Associative & Multi-dimensional Arrays",
        "duration": "9 دقائق",
        "order": 59,
        "videoId": ""
      },
      {
        "id": "php-mysql-L60",
        "courseId": "php-mysql",
        "title": "الحلقة 60 - المصفوفات المتقدمة Associative & Multi-dimensional Arrays",
        "duration": "14 دقائق",
        "order": 60,
        "videoId": ""
      },
      {
        "id": "php-mysql-L61",
        "courseId": "php-mysql",
        "title": "الحلقة 61 - الدوال البرمجية ونطاق المتغيرات Global & Local Scope",
        "duration": "12 دقائق",
        "order": 61,
        "videoId": ""
      },
      {
        "id": "php-mysql-L62",
        "courseId": "php-mysql",
        "title": "الحلقة 62 - الدوال البرمجية ونطاق المتغيرات Global & Local Scope",
        "duration": "15 دقائق",
        "order": 62,
        "videoId": ""
      },
      {
        "id": "php-mysql-L63",
        "courseId": "php-mysql",
        "title": "الحلقة 63 - الدوال البرمجية ونطاق المتغيرات Global & Local Scope",
        "duration": "14 دقائق",
        "order": 63,
        "videoId": ""
      },
      {
        "id": "php-mysql-L64",
        "courseId": "php-mysql",
        "title": "الحلقة 64 - الدوال البرمجية ونطاق المتغيرات Global & Local Scope",
        "duration": "11 دقائق",
        "order": 64,
        "videoId": ""
      },
      {
        "id": "php-mysql-L65",
        "courseId": "php-mysql",
        "title": "الحلقة 65 - الدوال البرمجية ونطاق المتغيرات Global & Local Scope",
        "duration": "10 دقائق",
        "order": 65,
        "videoId": ""
      },
      {
        "id": "php-mysql-L66",
        "courseId": "php-mysql",
        "title": "الحلقة 66 - الدوال البرمجية ونطاق المتغيرات Global & Local Scope",
        "duration": "13 دقائق",
        "order": 66,
        "videoId": ""
      },
      {
        "id": "php-mysql-L67",
        "courseId": "php-mysql",
        "title": "الحلقة 67 - الدوال البرمجية ونطاق المتغيرات Global & Local Scope",
        "duration": "13 دقائق",
        "order": 67,
        "videoId": ""
      },
      {
        "id": "php-mysql-L68",
        "courseId": "php-mysql",
        "title": "الحلقة 68 - الدوال البرمجية ونطاق المتغيرات Global & Local Scope",
        "duration": "12 دقائق",
        "order": 68,
        "videoId": ""
      },
      {
        "id": "php-mysql-L69",
        "courseId": "php-mysql",
        "title": "الحلقة 69 - الدوال البرمجية ونطاق المتغيرات Global & Local Scope",
        "duration": "12 دقائق",
        "order": 69,
        "videoId": ""
      },
      {
        "id": "php-mysql-L70",
        "courseId": "php-mysql",
        "title": "الحلقة 70 - الدوال البرمجية ونطاق المتغيرات Global & Local Scope",
        "duration": "14 دقائق",
        "order": 70,
        "videoId": ""
      },
      {
        "id": "php-mysql-L71",
        "courseId": "php-mysql",
        "title": "الحلقة 71 - النماذج واستقبال البيانات بـ $_GET و $_POST وفلترة المدخلات",
        "duration": "9 دقائق",
        "order": 71,
        "videoId": ""
      },
      {
        "id": "php-mysql-L72",
        "courseId": "php-mysql",
        "title": "الحلقة 72 - النماذج واستقبال البيانات بـ $_GET و $_POST وفلترة المدخلات",
        "duration": "9 دقائق",
        "order": 72,
        "videoId": ""
      },
      {
        "id": "php-mysql-L73",
        "courseId": "php-mysql",
        "title": "الحلقة 73 - النماذج واستقبال البيانات بـ $_GET و $_POST وفلترة المدخلات",
        "duration": "9 دقائق",
        "order": 73,
        "videoId": ""
      },
      {
        "id": "php-mysql-L74",
        "courseId": "php-mysql",
        "title": "الحلقة 74 - النماذج واستقبال البيانات بـ $_GET و $_POST وفلترة المدخلات",
        "duration": "13 دقائق",
        "order": 74,
        "videoId": ""
      },
      {
        "id": "php-mysql-L75",
        "courseId": "php-mysql",
        "title": "الحلقة 75 - النماذج واستقبال البيانات بـ $_GET و $_POST وفلترة المدخلات",
        "duration": "13 دقائق",
        "order": 75,
        "videoId": ""
      },
      {
        "id": "php-mysql-L76",
        "courseId": "php-mysql",
        "title": "الحلقة 76 - النماذج واستقبال البيانات بـ $_GET و $_POST وفلترة المدخلات",
        "duration": "13 دقائق",
        "order": 76,
        "videoId": ""
      },
      {
        "id": "php-mysql-L77",
        "courseId": "php-mysql",
        "title": "الحلقة 77 - النماذج واستقبال البيانات بـ $_GET و $_POST وفلترة المدخلات",
        "duration": "9 دقائق",
        "order": 77,
        "videoId": ""
      },
      {
        "id": "php-mysql-L78",
        "courseId": "php-mysql",
        "title": "الحلقة 78 - النماذج واستقبال البيانات بـ $_GET و $_POST وفلترة المدخلات",
        "duration": "12 دقائق",
        "order": 78,
        "videoId": ""
      },
      {
        "id": "php-mysql-L79",
        "courseId": "php-mysql",
        "title": "الحلقة 79 - النماذج واستقبال البيانات بـ $_GET و $_POST وفلترة المدخلات",
        "duration": "12 دقائق",
        "order": 79,
        "videoId": ""
      },
      {
        "id": "php-mysql-L80",
        "courseId": "php-mysql",
        "title": "الحلقة 80 - النماذج واستقبال البيانات بـ $_GET و $_POST وفلترة المدخلات",
        "duration": "13 دقائق",
        "order": 80,
        "videoId": ""
      },
      {
        "id": "php-mysql-L81",
        "courseId": "php-mysql",
        "title": "الحلقة 81 - قواعد البيانات MySQL وإنشاء الجداول والمفاتيح والعلاقات",
        "duration": "14 دقائق",
        "order": 81,
        "videoId": ""
      },
      {
        "id": "php-mysql-L82",
        "courseId": "php-mysql",
        "title": "الحلقة 82 - قواعد البيانات MySQL وإنشاء الجداول والمفاتيح والعلاقات",
        "duration": "14 دقائق",
        "order": 82,
        "videoId": ""
      },
      {
        "id": "php-mysql-L83",
        "courseId": "php-mysql",
        "title": "الحلقة 83 - قواعد البيانات MySQL وإنشاء الجداول والمفاتيح والعلاقات",
        "duration": "14 دقائق",
        "order": 83,
        "videoId": ""
      },
      {
        "id": "php-mysql-L84",
        "courseId": "php-mysql",
        "title": "الحلقة 84 - قواعد البيانات MySQL وإنشاء الجداول والمفاتيح والعلاقات",
        "duration": "13 دقائق",
        "order": 84,
        "videoId": ""
      },
      {
        "id": "php-mysql-L85",
        "courseId": "php-mysql",
        "title": "الحلقة 85 - قواعد البيانات MySQL وإنشاء الجداول والمفاتيح والعلاقات",
        "duration": "13 دقائق",
        "order": 85,
        "videoId": ""
      },
      {
        "id": "php-mysql-L86",
        "courseId": "php-mysql",
        "title": "الحلقة 86 - قواعد البيانات MySQL وإنشاء الجداول والمفاتيح والعلاقات",
        "duration": "8 دقائق",
        "order": 86,
        "videoId": ""
      },
      {
        "id": "php-mysql-L87",
        "courseId": "php-mysql",
        "title": "الحلقة 87 - قواعد البيانات MySQL وإنشاء الجداول والمفاتيح والعلاقات",
        "duration": "13 دقائق",
        "order": 87,
        "videoId": ""
      },
      {
        "id": "php-mysql-L88",
        "courseId": "php-mysql",
        "title": "الحلقة 88 - قواعد البيانات MySQL وإنشاء الجداول والمفاتيح والعلاقات",
        "duration": "15 دقائق",
        "order": 88,
        "videoId": ""
      },
      {
        "id": "php-mysql-L89",
        "courseId": "php-mysql",
        "title": "الحلقة 89 - قواعد البيانات MySQL وإنشاء الجداول والمفاتيح والعلاقات",
        "duration": "14 دقائق",
        "order": 89,
        "videoId": ""
      },
      {
        "id": "php-mysql-L90",
        "courseId": "php-mysql",
        "title": "الحلقة 90 - قواعد البيانات MySQL وإنشاء الجداول والمفاتيح والعلاقات",
        "duration": "10 دقائق",
        "order": 90,
        "videoId": ""
      },
      {
        "id": "php-mysql-L91",
        "courseId": "php-mysql",
        "title": "الحلقة 91 - استعلامات SQL والربط باستخدام PDO لتفادي الاختراقات",
        "duration": "14 دقائق",
        "order": 91,
        "videoId": ""
      },
      {
        "id": "php-mysql-L92",
        "courseId": "php-mysql",
        "title": "الحلقة 92 - استعلامات SQL والربط باستخدام PDO لتفادي الاختراقات",
        "duration": "12 دقائق",
        "order": 92,
        "videoId": ""
      },
      {
        "id": "php-mysql-L93",
        "courseId": "php-mysql",
        "title": "الحلقة 93 - استعلامات SQL والربط باستخدام PDO لتفادي الاختراقات",
        "duration": "10 دقائق",
        "order": 93,
        "videoId": ""
      },
      {
        "id": "php-mysql-L94",
        "courseId": "php-mysql",
        "title": "الحلقة 94 - استعلامات SQL والربط باستخدام PDO لتفادي الاختراقات",
        "duration": "8 دقائق",
        "order": 94,
        "videoId": ""
      },
      {
        "id": "php-mysql-L95",
        "courseId": "php-mysql",
        "title": "الحلقة 95 - استعلامات SQL والربط باستخدام PDO لتفادي الاختراقات",
        "duration": "11 دقائق",
        "order": 95,
        "videoId": ""
      },
      {
        "id": "php-mysql-L96",
        "courseId": "php-mysql",
        "title": "الحلقة 96 - استعلامات SQL والربط باستخدام PDO لتفادي الاختراقات",
        "duration": "14 دقائق",
        "order": 96,
        "videoId": ""
      },
      {
        "id": "php-mysql-L97",
        "courseId": "php-mysql",
        "title": "الحلقة 97 - استعلامات SQL والربط باستخدام PDO لتفادي الاختراقات",
        "duration": "8 دقائق",
        "order": 97,
        "videoId": ""
      },
      {
        "id": "php-mysql-L98",
        "courseId": "php-mysql",
        "title": "الحلقة 98 - استعلامات SQL والربط باستخدام PDO لتفادي الاختراقات",
        "duration": "9 دقائق",
        "order": 98,
        "videoId": ""
      },
      {
        "id": "php-mysql-L99",
        "courseId": "php-mysql",
        "title": "الحلقة 99 - نظام تسجيل الدخول والجلسات Sessions والـ Cookies وتطبيق عملي متكامل",
        "duration": "12 دقائق",
        "order": 99,
        "videoId": ""
      },
      {
        "id": "php-mysql-L100",
        "courseId": "php-mysql",
        "title": "الحلقة 100 - نظام تسجيل الدخول والجلسات Sessions والـ Cookies وتطبيق عملي متكامل",
        "duration": "9 دقائق",
        "order": 100,
        "videoId": ""
      },
      {
        "id": "php-mysql-L101",
        "courseId": "php-mysql",
        "title": "الحلقة 101 - نظام تسجيل الدخول والجلسات Sessions والـ Cookies وتطبيق عملي متكامل",
        "duration": "11 دقائق",
        "order": 101,
        "videoId": ""
      },
      {
        "id": "php-mysql-L102",
        "courseId": "php-mysql",
        "title": "الحلقة 102 - نظام تسجيل الدخول والجلسات Sessions والـ Cookies وتطبيق عملي متكامل",
        "duration": "13 دقائق",
        "order": 102,
        "videoId": ""
      },
      {
        "id": "php-mysql-L103",
        "courseId": "php-mysql",
        "title": "الحلقة 103 - نظام تسجيل الدخول والجلسات Sessions والـ Cookies وتطبيق عملي متكامل",
        "duration": "9 دقائق",
        "order": 103,
        "videoId": ""
      }
    ]
  },
  {
    "id": "typescript",
    "title": "كورس لغة TypeScript الاحترافي",
    "description": "تعلّم كيف تضيف قوة الأنواع الثابتة (Static Typing) إلى تطبيق الجافا سكريبت لتفادي الأخطاء البرمجية الشائعة وبناء مشاريع كبرى قابلة للتوسع.",
    "category": "Front-End",
    "year": "2022",
    "duration": "8 ساعات",
    "playlistId": "PLDoPjvoNmBAyFvXfM4bB8mD-scV-7f66a",
    "lessons": [
      {
        "id": "typescript-L1",
        "courseId": "typescript",
        "title": "الحلقة 1 - مقدمة عن TypeScript والفرق بينها وبين JS وكيفية التثبيت والترجمة",
        "duration": "11 دقائق",
        "order": 1,
        "videoId": ""
      },
      {
        "id": "typescript-L2",
        "courseId": "typescript",
        "title": "الحلقة 2 - مقدمة عن TypeScript والفرق بينها وبين JS وكيفية التثبيت والترجمة",
        "duration": "9 دقائق",
        "order": 2,
        "videoId": ""
      },
      {
        "id": "typescript-L3",
        "courseId": "typescript",
        "title": "الحلقة 3 - مقدمة عن TypeScript والفرق بينها وبين JS وكيفية التثبيت والترجمة",
        "duration": "10 دقائق",
        "order": 3,
        "videoId": ""
      },
      {
        "id": "typescript-L4",
        "courseId": "typescript",
        "title": "الحلقة 4 - مقدمة عن TypeScript والفرق بينها وبين JS وكيفية التثبيت والترجمة",
        "duration": "12 دقائق",
        "order": 4,
        "videoId": ""
      },
      {
        "id": "typescript-L5",
        "courseId": "typescript",
        "title": "الحلقة 5 - مقدمة عن TypeScript والفرق بينها وبين JS وكيفية التثبيت والترجمة",
        "duration": "11 دقائق",
        "order": 5,
        "videoId": ""
      },
      {
        "id": "typescript-L6",
        "courseId": "typescript",
        "title": "الحلقة 6 - مقدمة عن TypeScript والفرق بينها وبين JS وكيفية التثبيت والترجمة",
        "duration": "9 دقائق",
        "order": 6,
        "videoId": ""
      },
      {
        "id": "typescript-L7",
        "courseId": "typescript",
        "title": "الحلقة 7 - أنواع البيانات الأساسية (Type Annotations) ومفهوم الـ Strict Mode",
        "duration": "15 دقائق",
        "order": 7,
        "videoId": ""
      },
      {
        "id": "typescript-L8",
        "courseId": "typescript",
        "title": "الحلقة 8 - أنواع البيانات الأساسية (Type Annotations) ومفهوم الـ Strict Mode",
        "duration": "12 دقائق",
        "order": 8,
        "videoId": ""
      },
      {
        "id": "typescript-L9",
        "courseId": "typescript",
        "title": "الحلقة 9 - أنواع البيانات الأساسية (Type Annotations) ومفهوم الـ Strict Mode",
        "duration": "14 دقائق",
        "order": 9,
        "videoId": ""
      },
      {
        "id": "typescript-L10",
        "courseId": "typescript",
        "title": "الحلقة 10 - أنواع البيانات الأساسية (Type Annotations) ومفهوم الـ Strict Mode",
        "duration": "9 دقائق",
        "order": 10,
        "videoId": ""
      },
      {
        "id": "typescript-L11",
        "courseId": "typescript",
        "title": "الحلقة 11 - أنواع البيانات الأساسية (Type Annotations) ومفهوم الـ Strict Mode",
        "duration": "10 دقائق",
        "order": 11,
        "videoId": ""
      },
      {
        "id": "typescript-L12",
        "courseId": "typescript",
        "title": "الحلقة 12 - أنواع البيانات الأساسية (Type Annotations) ومفهوم الـ Strict Mode",
        "duration": "8 دقائق",
        "order": 12,
        "videoId": ""
      },
      {
        "id": "typescript-L13",
        "courseId": "typescript",
        "title": "الحلقة 13 - المصفوفات والتنظيم المتقدم للبيانات والـ Tuples والـ Type Aliases",
        "duration": "11 دقائق",
        "order": 13,
        "videoId": ""
      },
      {
        "id": "typescript-L14",
        "courseId": "typescript",
        "title": "الحلقة 14 - المصفوفات والتنظيم المتقدم للبيانات والـ Tuples والـ Type Aliases",
        "duration": "13 دقائق",
        "order": 14,
        "videoId": ""
      },
      {
        "id": "typescript-L15",
        "courseId": "typescript",
        "title": "الحلقة 15 - المصفوفات والتنظيم المتقدم للبيانات والـ Tuples والـ Type Aliases",
        "duration": "12 دقائق",
        "order": 15,
        "videoId": ""
      },
      {
        "id": "typescript-L16",
        "courseId": "typescript",
        "title": "الحلقة 16 - المصفوفات والتنظيم المتقدم للبيانات والـ Tuples والـ Type Aliases",
        "duration": "10 دقائق",
        "order": 16,
        "videoId": ""
      },
      {
        "id": "typescript-L17",
        "courseId": "typescript",
        "title": "الحلقة 17 - المصفوفات والتنظيم المتقدم للبيانات والـ Tuples والـ Type Aliases",
        "duration": "14 دقائق",
        "order": 17,
        "videoId": ""
      },
      {
        "id": "typescript-L18",
        "courseId": "typescript",
        "title": "الحلقة 18 - المصفوفات والتنظيم المتقدم للبيانات والـ Tuples والـ Type Aliases",
        "duration": "13 دقائق",
        "order": 18,
        "videoId": ""
      },
      {
        "id": "typescript-L19",
        "courseId": "typescript",
        "title": "الحلقة 19 - شرح الدوال والـ Optional/Default Parameters والـ Rest Parameters",
        "duration": "13 دقائق",
        "order": 19,
        "videoId": ""
      },
      {
        "id": "typescript-L20",
        "courseId": "typescript",
        "title": "الحلقة 20 - شرح الدوال والـ Optional/Default Parameters والـ Rest Parameters",
        "duration": "13 دقائق",
        "order": 20,
        "videoId": ""
      },
      {
        "id": "typescript-L21",
        "courseId": "typescript",
        "title": "الحلقة 21 - شرح الدوال والـ Optional/Default Parameters والـ Rest Parameters",
        "duration": "15 دقائق",
        "order": 21,
        "videoId": ""
      },
      {
        "id": "typescript-L22",
        "courseId": "typescript",
        "title": "الحلقة 22 - شرح الدوال والـ Optional/Default Parameters والـ Rest Parameters",
        "duration": "9 دقائق",
        "order": 22,
        "videoId": ""
      },
      {
        "id": "typescript-L23",
        "courseId": "typescript",
        "title": "الحلقة 23 - شرح الدوال والـ Optional/Default Parameters والـ Rest Parameters",
        "duration": "11 دقائق",
        "order": 23,
        "videoId": ""
      },
      {
        "id": "typescript-L24",
        "courseId": "typescript",
        "title": "الحلقة 24 - شرح الدوال والـ Optional/Default Parameters والـ Rest Parameters",
        "duration": "11 دقائق",
        "order": 24,
        "videoId": ""
      },
      {
        "id": "typescript-L25",
        "courseId": "typescript",
        "title": "الحلقة 25 - الواجهات Interfaces والفرق بينها وبين الـ Type Aliases وكتابة الكائنات المتقدمة",
        "duration": "11 دقائق",
        "order": 25,
        "videoId": ""
      },
      {
        "id": "typescript-L26",
        "courseId": "typescript",
        "title": "الحلقة 26 - الواجهات Interfaces والفرق بينها وبين الـ Type Aliases وكتابة الكائنات المتقدمة",
        "duration": "11 دقائق",
        "order": 26,
        "videoId": ""
      },
      {
        "id": "typescript-L27",
        "courseId": "typescript",
        "title": "الحلقة 27 - الواجهات Interfaces والفرق بينها وبين الـ Type Aliases وكتابة الكائنات المتقدمة",
        "duration": "10 دقائق",
        "order": 27,
        "videoId": ""
      },
      {
        "id": "typescript-L28",
        "courseId": "typescript",
        "title": "الحلقة 28 - الواجهات Interfaces والفرق بينها وبين الـ Type Aliases وكتابة الكائنات المتقدمة",
        "duration": "15 دقائق",
        "order": 28,
        "videoId": ""
      },
      {
        "id": "typescript-L29",
        "courseId": "typescript",
        "title": "الحلقة 29 - الواجهات Interfaces والفرق بينها وبين الـ Type Aliases وكتابة الكائنات المتقدمة",
        "duration": "8 دقائق",
        "order": 29,
        "videoId": ""
      },
      {
        "id": "typescript-L30",
        "courseId": "typescript",
        "title": "الحلقة 30 - الواجهات Interfaces والفرق بينها وبين الـ Type Aliases وكتابة الكائنات المتقدمة",
        "duration": "15 دقائق",
        "order": 30,
        "videoId": ""
      },
      {
        "id": "typescript-L31",
        "courseId": "typescript",
        "title": "الحلقة 31 - البرمجة كائنية التوجه OOP في TypeScript والـ Class Access Modifiers",
        "duration": "15 دقائق",
        "order": 31,
        "videoId": ""
      },
      {
        "id": "typescript-L32",
        "courseId": "typescript",
        "title": "الحلقة 32 - البرمجة كائنية التوجه OOP في TypeScript والـ Class Access Modifiers",
        "duration": "15 دقائق",
        "order": 32,
        "videoId": ""
      },
      {
        "id": "typescript-L33",
        "courseId": "typescript",
        "title": "الحلقة 33 - البرمجة كائنية التوجه OOP في TypeScript والـ Class Access Modifiers",
        "duration": "12 دقائق",
        "order": 33,
        "videoId": ""
      },
      {
        "id": "typescript-L34",
        "courseId": "typescript",
        "title": "الحلقة 34 - البرمجة كائنية التوجه OOP في TypeScript والـ Class Access Modifiers",
        "duration": "15 دقائق",
        "order": 34,
        "videoId": ""
      },
      {
        "id": "typescript-L35",
        "courseId": "typescript",
        "title": "الحلقة 35 - البرمجة كائنية التوجه OOP في TypeScript والـ Class Access Modifiers",
        "duration": "12 دقائق",
        "order": 35,
        "videoId": ""
      },
      {
        "id": "typescript-L36",
        "courseId": "typescript",
        "title": "الحلقة 36 - الميزات المتقدمة (Generics, Type Assertions) وملف الإعداد tsconfig.json",
        "duration": "12 دقائق",
        "order": 36,
        "videoId": ""
      },
      {
        "id": "typescript-L37",
        "courseId": "typescript",
        "title": "الحلقة 37 - الميزات المتقدمة (Generics, Type Assertions) وملف الإعداد tsconfig.json",
        "duration": "10 دقائق",
        "order": 37,
        "videoId": ""
      },
      {
        "id": "typescript-L38",
        "courseId": "typescript",
        "title": "الحلقة 38 - الميزات المتقدمة (Generics, Type Assertions) وملف الإعداد tsconfig.json",
        "duration": "12 دقائق",
        "order": 38,
        "videoId": ""
      },
      {
        "id": "typescript-L39",
        "courseId": "typescript",
        "title": "الحلقة 39 - الميزات المتقدمة (Generics, Type Assertions) وملف الإعداد tsconfig.json",
        "duration": "11 دقائق",
        "order": 39,
        "videoId": ""
      }
    ]
  },
  {
    "id": "git-github",
    "title": "إدارة المشاريع وإصدارات الكود بـ Git & GitHub",
    "description": "فهم نظام التحكم في الإصدارات Git وكيفية حفظ الكود وتتبع التغييرات والعمل في فرق برمجية ومشاركة المشاريع مع العالم عبر GitHub.",
    "category": "Developer Tools",
    "year": "2021",
    "duration": "6 ساعات",
    "playlistId": "PLDoPjvoNmBAw4eOj7YPsjcy2M3TGB0Gis",
    "lessons": [
      {
        "id": "git-github-L1",
        "courseId": "git-github",
        "title": "الحلقة 1 - مقدمة عن نظام تتبع النسخ وتثبيت Git وضبط الإعدادات الأساسية",
        "duration": "11 دقائق",
        "order": 1,
        "videoId": ""
      },
      {
        "id": "git-github-L2",
        "courseId": "git-github",
        "title": "الحلقة 2 - مقدمة عن نظام تتبع النسخ وتثبيت Git وضبط الإعدادات الأساسية",
        "duration": "13 دقائق",
        "order": 2,
        "videoId": ""
      },
      {
        "id": "git-github-L3",
        "courseId": "git-github",
        "title": "الحلقة 3 - مقدمة عن نظام تتبع النسخ وتثبيت Git وضبط الإعدادات الأساسية",
        "duration": "11 دقائق",
        "order": 3,
        "videoId": ""
      },
      {
        "id": "git-github-L4",
        "courseId": "git-github",
        "title": "الحلقة 4 - مقدمة عن نظام تتبع النسخ وتثبيت Git وضبط الإعدادات الأساسية",
        "duration": "14 دقائق",
        "order": 4,
        "videoId": ""
      },
      {
        "id": "git-github-L5",
        "courseId": "git-github",
        "title": "الحلقة 5 - مقدمة عن نظام تتبع النسخ وتثبيت Git وضبط الإعدادات الأساسية",
        "duration": "15 دقائق",
        "order": 5,
        "videoId": ""
      },
      {
        "id": "git-github-L6",
        "courseId": "git-github",
        "title": "الحلقة 6 - المستودعات المحلية (Local Repository) والأوامر الأساسية (Add, Commit, Status)",
        "duration": "9 دقائق",
        "order": 6,
        "videoId": ""
      },
      {
        "id": "git-github-L7",
        "courseId": "git-github",
        "title": "الحلقة 7 - المستودعات المحلية (Local Repository) والأوامر الأساسية (Add, Commit, Status)",
        "duration": "12 دقائق",
        "order": 7,
        "videoId": ""
      },
      {
        "id": "git-github-L8",
        "courseId": "git-github",
        "title": "الحلقة 8 - المستودعات المحلية (Local Repository) والأوامر الأساسية (Add, Commit, Status)",
        "duration": "9 دقائق",
        "order": 8,
        "videoId": ""
      },
      {
        "id": "git-github-L9",
        "courseId": "git-github",
        "title": "الحلقة 9 - المستودعات المحلية (Local Repository) والأوامر الأساسية (Add, Commit, Status)",
        "duration": "12 دقائق",
        "order": 9,
        "videoId": ""
      },
      {
        "id": "git-github-L10",
        "courseId": "git-github",
        "title": "الحلقة 10 - المستودعات المحلية (Local Repository) والأوامر الأساسية (Add, Commit, Status)",
        "duration": "15 دقائق",
        "order": 10,
        "videoId": ""
      },
      {
        "id": "git-github-L11",
        "courseId": "git-github",
        "title": "الحلقة 11 - التعامل مع الفروع (Branches) والدمج (Merge) وحل التعارضات (Conflict Resolution)",
        "duration": "8 دقائق",
        "order": 11,
        "videoId": ""
      },
      {
        "id": "git-github-L12",
        "courseId": "git-github",
        "title": "الحلقة 12 - التعامل مع الفروع (Branches) والدمج (Merge) وحل التعارضات (Conflict Resolution)",
        "duration": "9 دقائق",
        "order": 12,
        "videoId": ""
      },
      {
        "id": "git-github-L13",
        "courseId": "git-github",
        "title": "الحلقة 13 - التعامل مع الفروع (Branches) والدمج (Merge) وحل التعارضات (Conflict Resolution)",
        "duration": "10 دقائق",
        "order": 13,
        "videoId": ""
      },
      {
        "id": "git-github-L14",
        "courseId": "git-github",
        "title": "الحلقة 14 - التعامل مع الفروع (Branches) والدمج (Merge) وحل التعارضات (Conflict Resolution)",
        "duration": "9 دقائق",
        "order": 14,
        "videoId": ""
      },
      {
        "id": "git-github-L15",
        "courseId": "git-github",
        "title": "الحلقة 15 - التعامل مع الفروع (Branches) والدمج (Merge) وحل التعارضات (Conflict Resolution)",
        "duration": "11 دقائق",
        "order": 15,
        "videoId": ""
      },
      {
        "id": "git-github-L16",
        "courseId": "git-github",
        "title": "الحلقة 16 - مشاركة الأكواد على GitHub والمستودعات السحابية (Push, Pull, Clone, Fork)",
        "duration": "9 دقائق",
        "order": 16,
        "videoId": ""
      },
      {
        "id": "git-github-L17",
        "courseId": "git-github",
        "title": "الحلقة 17 - مشاركة الأكواد على GitHub والمستودعات السحابية (Push, Pull, Clone, Fork)",
        "duration": "10 دقائق",
        "order": 17,
        "videoId": ""
      },
      {
        "id": "git-github-L18",
        "courseId": "git-github",
        "title": "الحلقة 18 - مشاركة الأكواد على GitHub والمستودعات السحابية (Push, Pull, Clone, Fork)",
        "duration": "11 دقائق",
        "order": 18,
        "videoId": ""
      },
      {
        "id": "git-github-L19",
        "courseId": "git-github",
        "title": "الحلقة 19 - مشاركة الأكواد على GitHub والمستودعات السحابية (Push, Pull, Clone, Fork)",
        "duration": "10 دقائق",
        "order": 19,
        "videoId": ""
      },
      {
        "id": "git-github-L20",
        "courseId": "git-github",
        "title": "الحلقة 20 - مشاركة الأكواد على GitHub والمستودعات السحابية (Push, Pull, Clone, Fork)",
        "duration": "11 دقائق",
        "order": 20,
        "videoId": ""
      },
      {
        "id": "git-github-L21",
        "courseId": "git-github",
        "title": "الحلقة 21 - مشاركة الأكواد على GitHub والمستودعات السحابية (Push, Pull, Clone, Fork)",
        "duration": "10 دقائق",
        "order": 21,
        "videoId": ""
      }
    ]
  },
  {
    "id": "sass",
    "title": "كورس لغة التنسيق المتقدمة Sass",
    "description": "قم بترقية أسلوب كتابتك لـ CSS مع Sass. ستتعلم المتغيرات، التداخل، الميكسنز، والدوال البرمجية لإنشاء تنسيقات فائقة المرونة.",
    "category": "Front-End",
    "year": "2021",
    "duration": "5 ساعات",
    "playlistId": "PLDoPjvoNmBAxlVlI0Dcl77G0Lidm9bV0G",
    "lessons": [
      {
        "id": "sass-L1",
        "courseId": "sass",
        "title": "الحلقة 1 - مقدمة عن Sass وتثبيت المترجم والربط وتسهيل عملية التطوير",
        "duration": "13 دقائق",
        "order": 1,
        "videoId": ""
      },
      {
        "id": "sass-L2",
        "courseId": "sass",
        "title": "الحلقة 2 - مقدمة عن Sass وتثبيت المترجم والربط وتسهيل عملية التطوير",
        "duration": "11 دقائق",
        "order": 2,
        "videoId": ""
      },
      {
        "id": "sass-L3",
        "courseId": "sass",
        "title": "الحلقة 3 - مقدمة عن Sass وتثبيت المترجم والربط وتسهيل عملية التطوير",
        "duration": "15 دقائق",
        "order": 3,
        "videoId": ""
      },
      {
        "id": "sass-L4",
        "courseId": "sass",
        "title": "الحلقة 4 - مقدمة عن Sass وتثبيت المترجم والربط وتسهيل عملية التطوير",
        "duration": "12 دقائق",
        "order": 4,
        "videoId": ""
      },
      {
        "id": "sass-L5",
        "courseId": "sass",
        "title": "الحلقة 5 - مقدمة عن Sass وتثبيت المترجم والربط وتسهيل عملية التطوير",
        "duration": "8 دقائق",
        "order": 5,
        "videoId": ""
      },
      {
        "id": "sass-L6",
        "courseId": "sass",
        "title": "الحلقة 6 - المتغيرات (Variables) والتعشيش (Nesting) في Sass لتنظيم الأكواد",
        "duration": "9 دقائق",
        "order": 6,
        "videoId": ""
      },
      {
        "id": "sass-L7",
        "courseId": "sass",
        "title": "الحلقة 7 - المتغيرات (Variables) والتعشيش (Nesting) في Sass لتنظيم الأكواد",
        "duration": "15 دقائق",
        "order": 7,
        "videoId": ""
      },
      {
        "id": "sass-L8",
        "courseId": "sass",
        "title": "الحلقة 8 - المتغيرات (Variables) والتعشيش (Nesting) في Sass لتنظيم الأكواد",
        "duration": "13 دقائق",
        "order": 8,
        "videoId": ""
      },
      {
        "id": "sass-L9",
        "courseId": "sass",
        "title": "الحلقة 9 - المتغيرات (Variables) والتعشيش (Nesting) في Sass لتنظيم الأكواد",
        "duration": "10 دقائق",
        "order": 9,
        "videoId": ""
      },
      {
        "id": "sass-L10",
        "courseId": "sass",
        "title": "الحلقة 10 - المتغيرات (Variables) والتعشيش (Nesting) في Sass لتنظيم الأكواد",
        "duration": "12 دقائق",
        "order": 10,
        "videoId": ""
      },
      {
        "id": "sass-L11",
        "courseId": "sass",
        "title": "الحلقة 11 - المكونات والميكسنز (Mixins) والاستيراد (Import) والـ Extend لتقليل التكرار",
        "duration": "11 دقائق",
        "order": 11,
        "videoId": ""
      },
      {
        "id": "sass-L12",
        "courseId": "sass",
        "title": "الحلقة 12 - المكونات والميكسنز (Mixins) والاستيراد (Import) والـ Extend لتقليل التكرار",
        "duration": "8 دقائق",
        "order": 12,
        "videoId": ""
      },
      {
        "id": "sass-L13",
        "courseId": "sass",
        "title": "الحلقة 13 - المكونات والميكسنز (Mixins) والاستيراد (Import) والـ Extend لتقليل التكرار",
        "duration": "8 دقائق",
        "order": 13,
        "videoId": ""
      },
      {
        "id": "sass-L14",
        "courseId": "sass",
        "title": "الحلقة 14 - المكونات والميكسنز (Mixins) والاستيراد (Import) والـ Extend لتقليل التكرار",
        "duration": "8 دقائق",
        "order": 14,
        "videoId": ""
      },
      {
        "id": "sass-L15",
        "courseId": "sass",
        "title": "الحلقة 15 - المكونات والميكسنز (Mixins) والاستيراد (Import) والـ Extend لتقليل التكرار",
        "duration": "8 دقائق",
        "order": 15,
        "videoId": ""
      },
      {
        "id": "sass-L16",
        "courseId": "sass",
        "title": "الحلقة 16 - الدوال والعمليات الرياضية والشروط والحلقات التكرارية لبناء إطارات عمل مخصصة",
        "duration": "11 دقائق",
        "order": 16,
        "videoId": ""
      },
      {
        "id": "sass-L17",
        "courseId": "sass",
        "title": "الحلقة 17 - الدوال والعمليات الرياضية والشروط والحلقات التكرارية لبناء إطارات عمل مخصصة",
        "duration": "15 دقائق",
        "order": 17,
        "videoId": ""
      },
      {
        "id": "sass-L18",
        "courseId": "sass",
        "title": "الحلقة 18 - الدوال والعمليات الرياضية والشروط والحلقات التكرارية لبناء إطارات عمل مخصصة",
        "duration": "8 دقائق",
        "order": 18,
        "videoId": ""
      },
      {
        "id": "sass-L19",
        "courseId": "sass",
        "title": "الحلقة 19 - الدوال والعمليات الرياضية والشروط والحلقات التكرارية لبناء إطارات عمل مخصصة",
        "duration": "9 دقائق",
        "order": 19,
        "videoId": ""
      },
      {
        "id": "sass-L20",
        "courseId": "sass",
        "title": "الحلقة 20 - الدوال والعمليات الرياضية والشروط والحلقات التكرارية لبناء إطارات عمل مخصصة",
        "duration": "9 دقائق",
        "order": 20,
        "videoId": ""
      },
      {
        "id": "sass-L21",
        "courseId": "sass",
        "title": "الحلقة 21 - الدوال والعمليات الرياضية والشروط والحلقات التكرارية لبناء إطارات عمل مخصصة",
        "duration": "9 دقائق",
        "order": 21,
        "videoId": ""
      }
    ]
  },
  {
    "id": "command-line",
    "title": "كورس موجه الأوامر Command Line (CLI)",
    "description": "تعلّم كيف تستخدم الطرفية وموجه الأوامر كالمحترفين لتسريع إنتاجيتك وإدارة الملفات والمشاريع وتنفيذ أوامر الـ Build بيسر وسهولة.",
    "category": "Developer Tools",
    "year": "2021",
    "duration": "3 ساعات",
    "playlistId": "PLDoPjvoNmBAzZpxG_W8RL4fE88Xn_H-aZ",
    "lessons": [
      {
        "id": "command-line-L1",
        "courseId": "command-line",
        "title": "الحلقة 1 - مقدمة عن الطرفية CLI والتعرف على واجهة الأوامر والتنقل بين المجلدات (cd, ls, pwd)",
        "duration": "15 دقائق",
        "order": 1,
        "videoId": ""
      },
      {
        "id": "command-line-L2",
        "courseId": "command-line",
        "title": "الحلقة 2 - مقدمة عن الطرفية CLI والتعرف على واجهة الأوامر والتنقل بين المجلدات (cd, ls, pwd)",
        "duration": "12 دقائق",
        "order": 2,
        "videoId": ""
      },
      {
        "id": "command-line-L3",
        "courseId": "command-line",
        "title": "الحلقة 3 - مقدمة عن الطرفية CLI والتعرف على واجهة الأوامر والتنقل بين المجلدات (cd, ls, pwd)",
        "duration": "13 دقائق",
        "order": 3,
        "videoId": ""
      },
      {
        "id": "command-line-L4",
        "courseId": "command-line",
        "title": "الحلقة 4 - مقدمة عن الطرفية CLI والتعرف على واجهة الأوامر والتنقل بين المجلدات (cd, ls, pwd)",
        "duration": "12 دقائق",
        "order": 4,
        "videoId": ""
      },
      {
        "id": "command-line-L5",
        "courseId": "command-line",
        "title": "الحلقة 5 - إنشاء وحذف وتعديل المجلدات والملفات (mkdir, touch, rm, mv, cp) بالتفصيل",
        "duration": "10 دقائق",
        "order": 5,
        "videoId": ""
      },
      {
        "id": "command-line-L6",
        "courseId": "command-line",
        "title": "الحلقة 6 - إنشاء وحذف وتعديل المجلدات والملفات (mkdir, touch, rm, mv, cp) بالتفصيل",
        "duration": "10 دقائق",
        "order": 6,
        "videoId": ""
      },
      {
        "id": "command-line-L7",
        "courseId": "command-line",
        "title": "الحلقة 7 - إنشاء وحذف وتعديل المجلدات والملفات (mkdir, touch, rm, mv, cp) بالتفصيل",
        "duration": "11 دقائق",
        "order": 7,
        "videoId": ""
      },
      {
        "id": "command-line-L8",
        "courseId": "command-line",
        "title": "الحلقة 8 - إنشاء وحذف وتعديل المجلدات والملفات (mkdir, touch, rm, mv, cp) بالتفصيل",
        "duration": "13 دقائق",
        "order": 8,
        "videoId": ""
      },
      {
        "id": "command-line-L9",
        "courseId": "command-line",
        "title": "الحلقة 9 - أوامر البحث والفلترة وأذونات الملفات وميزات تجميع وتنفيذ الأوامر المتكررة",
        "duration": "11 دقائق",
        "order": 9,
        "videoId": ""
      },
      {
        "id": "command-line-L10",
        "courseId": "command-line",
        "title": "الحلقة 10 - أوامر البحث والفلترة وأذونات الملفات وميزات تجميع وتنفيذ الأوامر المتكررة",
        "duration": "15 دقائق",
        "order": 10,
        "videoId": ""
      },
      {
        "id": "command-line-L11",
        "courseId": "command-line",
        "title": "الحلقة 11 - أوامر البحث والفلترة وأذونات الملفات وميزات تجميع وتنفيذ الأوامر المتكررة",
        "duration": "11 دقائق",
        "order": 11,
        "videoId": ""
      }
    ]
  },
  {
    "id": "cpp-2021",
    "title": "كورس لغة البرمجة C++ كامل (إصدار 2021)",
    "description": "البوابة الأساسية لعلوم الحاسوب وتنمية التفكير المنطقي. ستتعلم مفاهيم البرمجة من الصفر كإدارة الذاكرة، المؤشرات والبرمجة الكائنية OOP.",
    "category": "General Programming",
    "year": "2021",
    "duration": "25 ساعة",
    "playlistId": "PLDoPjvoNmBAyE_gei5d18qkfIe-Z8mSry",
    "lessons": [
      {
        "id": "cpp-2021-L1",
        "courseId": "cpp-2021",
        "title": "الحلقة 1 - مقدمة عن لغة C++ وتجهيز بيئة العمل ومترجمات الأكواد وكتابة أول برنامج",
        "duration": "13 دقائق",
        "order": 1,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L2",
        "courseId": "cpp-2021",
        "title": "الحلقة 2 - مقدمة عن لغة C++ وتجهيز بيئة العمل ومترجمات الأكواد وكتابة أول برنامج",
        "duration": "14 دقائق",
        "order": 2,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L3",
        "courseId": "cpp-2021",
        "title": "الحلقة 3 - مقدمة عن لغة C++ وتجهيز بيئة العمل ومترجمات الأكواد وكتابة أول برنامج",
        "duration": "9 دقائق",
        "order": 3,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L4",
        "courseId": "cpp-2021",
        "title": "الحلقة 4 - مقدمة عن لغة C++ وتجهيز بيئة العمل ومترجمات الأكواد وكتابة أول برنامج",
        "duration": "8 دقائق",
        "order": 4,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L5",
        "courseId": "cpp-2021",
        "title": "الحلقة 5 - مقدمة عن لغة C++ وتجهيز بيئة العمل ومترجمات الأكواد وكتابة أول برنامج",
        "duration": "14 دقائق",
        "order": 5,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L6",
        "courseId": "cpp-2021",
        "title": "الحلقة 6 - مقدمة عن لغة C++ وتجهيز بيئة العمل ومترجمات الأكواد وكتابة أول برنامج",
        "duration": "13 دقائق",
        "order": 6,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L7",
        "courseId": "cpp-2021",
        "title": "الحلقة 7 - مقدمة عن لغة C++ وتجهيز بيئة العمل ومترجمات الأكواد وكتابة أول برنامج",
        "duration": "9 دقائق",
        "order": 7,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L8",
        "courseId": "cpp-2021",
        "title": "الحلقة 8 - مقدمة عن لغة C++ وتجهيز بيئة العمل ومترجمات الأكواد وكتابة أول برنامج",
        "duration": "13 دقائق",
        "order": 8,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L9",
        "courseId": "cpp-2021",
        "title": "الحلقة 9 - مقدمة عن لغة C++ وتجهيز بيئة العمل ومترجمات الأكواد وكتابة أول برنامج",
        "duration": "12 دقائق",
        "order": 9,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L10",
        "courseId": "cpp-2021",
        "title": "الحلقة 10 - مقدمة عن لغة C++ وتجهيز بيئة العمل ومترجمات الأكواد وكتابة أول برنامج",
        "duration": "8 دقائق",
        "order": 10,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L11",
        "courseId": "cpp-2021",
        "title": "الحلقة 11 - المتغيرات وأنواع البيانات وحجم الذاكرة المستهلك ومخرجات كود الطباعة والشاشات",
        "duration": "8 دقائق",
        "order": 11,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L12",
        "courseId": "cpp-2021",
        "title": "الحلقة 12 - المتغيرات وأنواع البيانات وحجم الذاكرة المستهلك ومخرجات كود الطباعة والشاشات",
        "duration": "15 دقائق",
        "order": 12,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L13",
        "courseId": "cpp-2021",
        "title": "الحلقة 13 - المتغيرات وأنواع البيانات وحجم الذاكرة المستهلك ومخرجات كود الطباعة والشاشات",
        "duration": "14 دقائق",
        "order": 13,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L14",
        "courseId": "cpp-2021",
        "title": "الحلقة 14 - المتغيرات وأنواع البيانات وحجم الذاكرة المستهلك ومخرجات كود الطباعة والشاشات",
        "duration": "15 دقائق",
        "order": 14,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L15",
        "courseId": "cpp-2021",
        "title": "الحلقة 15 - المتغيرات وأنواع البيانات وحجم الذاكرة المستهلك ومخرجات كود الطباعة والشاشات",
        "duration": "8 دقائق",
        "order": 15,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L16",
        "courseId": "cpp-2021",
        "title": "الحلقة 16 - المتغيرات وأنواع البيانات وحجم الذاكرة المستهلك ومخرجات كود الطباعة والشاشات",
        "duration": "8 دقائق",
        "order": 16,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L17",
        "courseId": "cpp-2021",
        "title": "الحلقة 17 - المتغيرات وأنواع البيانات وحجم الذاكرة المستهلك ومخرجات كود الطباعة والشاشات",
        "duration": "11 دقائق",
        "order": 17,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L18",
        "courseId": "cpp-2021",
        "title": "الحلقة 18 - المتغيرات وأنواع البيانات وحجم الذاكرة المستهلك ومخرجات كود الطباعة والشاشات",
        "duration": "13 دقائق",
        "order": 18,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L19",
        "courseId": "cpp-2021",
        "title": "الحلقة 19 - المتغيرات وأنواع البيانات وحجم الذاكرة المستهلك ومخرجات كود الطباعة والشاشات",
        "duration": "11 دقائق",
        "order": 19,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L20",
        "courseId": "cpp-2021",
        "title": "الحلقة 20 - المتغيرات وأنواع البيانات وحجم الذاكرة المستهلك ومخرجات كود الطباعة والشاشات",
        "duration": "14 دقائق",
        "order": 20,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L21",
        "courseId": "cpp-2021",
        "title": "الحلقة 21 - المتغيرات وأنواع البيانات وحجم الذاكرة المستهلك ومخرجات كود الطباعة والشاشات",
        "duration": "10 دقائق",
        "order": 21,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L22",
        "courseId": "cpp-2021",
        "title": "الحلقة 22 - المتغيرات وأنواع البيانات وحجم الذاكرة المستهلك ومخرجات كود الطباعة والشاشات",
        "duration": "10 دقائق",
        "order": 22,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L23",
        "courseId": "cpp-2021",
        "title": "الحلقة 23 - العمليات الرياضية والمنطقية بالتفصيل وجمل الشروط المتعددة والتحقق منها",
        "duration": "8 دقائق",
        "order": 23,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L24",
        "courseId": "cpp-2021",
        "title": "الحلقة 24 - العمليات الرياضية والمنطقية بالتفصيل وجمل الشروط المتعددة والتحقق منها",
        "duration": "15 دقائق",
        "order": 24,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L25",
        "courseId": "cpp-2021",
        "title": "الحلقة 25 - العمليات الرياضية والمنطقية بالتفصيل وجمل الشروط المتعددة والتحقق منها",
        "duration": "14 دقائق",
        "order": 25,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L26",
        "courseId": "cpp-2021",
        "title": "الحلقة 26 - العمليات الرياضية والمنطقية بالتفصيل وجمل الشروط المتعددة والتحقق منها",
        "duration": "11 دقائق",
        "order": 26,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L27",
        "courseId": "cpp-2021",
        "title": "الحلقة 27 - العمليات الرياضية والمنطقية بالتفصيل وجمل الشروط المتعددة والتحقق منها",
        "duration": "8 دقائق",
        "order": 27,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L28",
        "courseId": "cpp-2021",
        "title": "الحلقة 28 - العمليات الرياضية والمنطقية بالتفصيل وجمل الشروط المتعددة والتحقق منها",
        "duration": "14 دقائق",
        "order": 28,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L29",
        "courseId": "cpp-2021",
        "title": "الحلقة 29 - العمليات الرياضية والمنطقية بالتفصيل وجمل الشروط المتعددة والتحقق منها",
        "duration": "9 دقائق",
        "order": 29,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L30",
        "courseId": "cpp-2021",
        "title": "الحلقة 30 - العمليات الرياضية والمنطقية بالتفصيل وجمل الشروط المتعددة والتحقق منها",
        "duration": "11 دقائق",
        "order": 30,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L31",
        "courseId": "cpp-2021",
        "title": "الحلقة 31 - العمليات الرياضية والمنطقية بالتفصيل وجمل الشروط المتعددة والتحقق منها",
        "duration": "8 دقائق",
        "order": 31,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L32",
        "courseId": "cpp-2021",
        "title": "الحلقة 32 - العمليات الرياضية والمنطقية بالتفصيل وجمل الشروط المتعددة والتحقق منها",
        "duration": "14 دقائق",
        "order": 32,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L33",
        "courseId": "cpp-2021",
        "title": "الحلقة 33 - العمليات الرياضية والمنطقية بالتفصيل وجمل الشروط المتعددة والتحقق منها",
        "duration": "9 دقائق",
        "order": 33,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L34",
        "courseId": "cpp-2021",
        "title": "الحلقة 34 - العمليات الرياضية والمنطقية بالتفصيل وجمل الشروط المتعددة والتحقق منها",
        "duration": "11 دقائق",
        "order": 34,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L35",
        "courseId": "cpp-2021",
        "title": "الحلقة 35 - العمليات الرياضية والمنطقية بالتفصيل وجمل الشروط المتعددة والتحقق منها",
        "duration": "14 دقائق",
        "order": 35,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L36",
        "courseId": "cpp-2021",
        "title": "الحلقة 36 - الحلقات التكرارية Loops والمصفوفات الأحادية ومتعددة الأبعاد والعمليات عليها",
        "duration": "12 دقائق",
        "order": 36,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L37",
        "courseId": "cpp-2021",
        "title": "الحلقة 37 - الحلقات التكرارية Loops والمصفوفات الأحادية ومتعددة الأبعاد والعمليات عليها",
        "duration": "12 دقائق",
        "order": 37,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L38",
        "courseId": "cpp-2021",
        "title": "الحلقة 38 - الحلقات التكرارية Loops والمصفوفات الأحادية ومتعددة الأبعاد والعمليات عليها",
        "duration": "9 دقائق",
        "order": 38,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L39",
        "courseId": "cpp-2021",
        "title": "الحلقة 39 - الحلقات التكرارية Loops والمصفوفات الأحادية ومتعددة الأبعاد والعمليات عليها",
        "duration": "13 دقائق",
        "order": 39,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L40",
        "courseId": "cpp-2021",
        "title": "الحلقة 40 - الحلقات التكرارية Loops والمصفوفات الأحادية ومتعددة الأبعاد والعمليات عليها",
        "duration": "15 دقائق",
        "order": 40,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L41",
        "courseId": "cpp-2021",
        "title": "الحلقة 41 - الحلقات التكرارية Loops والمصفوفات الأحادية ومتعددة الأبعاد والعمليات عليها",
        "duration": "8 دقائق",
        "order": 41,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L42",
        "courseId": "cpp-2021",
        "title": "الحلقة 42 - الحلقات التكرارية Loops والمصفوفات الأحادية ومتعددة الأبعاد والعمليات عليها",
        "duration": "8 دقائق",
        "order": 42,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L43",
        "courseId": "cpp-2021",
        "title": "الحلقة 43 - الحلقات التكرارية Loops والمصفوفات الأحادية ومتعددة الأبعاد والعمليات عليها",
        "duration": "13 دقائق",
        "order": 43,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L44",
        "courseId": "cpp-2021",
        "title": "الحلقة 44 - الحلقات التكرارية Loops والمصفوفات الأحادية ومتعددة الأبعاد والعمليات عليها",
        "duration": "9 دقائق",
        "order": 44,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L45",
        "courseId": "cpp-2021",
        "title": "الحلقة 45 - الحلقات التكرارية Loops والمصفوفات الأحادية ومتعددة الأبعاد والعمليات عليها",
        "duration": "10 دقائق",
        "order": 45,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L46",
        "courseId": "cpp-2021",
        "title": "الحلقة 46 - الحلقات التكرارية Loops والمصفوفات الأحادية ومتعددة الأبعاد والعمليات عليها",
        "duration": "10 دقائق",
        "order": 46,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L47",
        "courseId": "cpp-2021",
        "title": "الحلقة 47 - الحلقات التكرارية Loops والمصفوفات الأحادية ومتعددة الأبعاد والعمليات عليها",
        "duration": "15 دقائق",
        "order": 47,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L48",
        "courseId": "cpp-2021",
        "title": "الحلقة 48 - الحلقات التكرارية Loops والمصفوفات الأحادية ومتعددة الأبعاد والعمليات عليها",
        "duration": "15 دقائق",
        "order": 48,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L49",
        "courseId": "cpp-2021",
        "title": "الحلقة 49 - الدوال البرمجية (Functions) والبارامترات والتحميل الزائد (Overloading) والمؤشرات (Pointers)",
        "duration": "9 دقائق",
        "order": 49,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L50",
        "courseId": "cpp-2021",
        "title": "الحلقة 50 - الدوال البرمجية (Functions) والبارامترات والتحميل الزائد (Overloading) والمؤشرات (Pointers)",
        "duration": "8 دقائق",
        "order": 50,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L51",
        "courseId": "cpp-2021",
        "title": "الحلقة 51 - الدوال البرمجية (Functions) والبارامترات والتحميل الزائد (Overloading) والمؤشرات (Pointers)",
        "duration": "13 دقائق",
        "order": 51,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L52",
        "courseId": "cpp-2021",
        "title": "الحلقة 52 - الدوال البرمجية (Functions) والبارامترات والتحميل الزائد (Overloading) والمؤشرات (Pointers)",
        "duration": "9 دقائق",
        "order": 52,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L53",
        "courseId": "cpp-2021",
        "title": "الحلقة 53 - الدوال البرمجية (Functions) والبارامترات والتحميل الزائد (Overloading) والمؤشرات (Pointers)",
        "duration": "11 دقائق",
        "order": 53,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L54",
        "courseId": "cpp-2021",
        "title": "الحلقة 54 - الدوال البرمجية (Functions) والبارامترات والتحميل الزائد (Overloading) والمؤشرات (Pointers)",
        "duration": "12 دقائق",
        "order": 54,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L55",
        "courseId": "cpp-2021",
        "title": "الحلقة 55 - الدوال البرمجية (Functions) والبارامترات والتحميل الزائد (Overloading) والمؤشرات (Pointers)",
        "duration": "10 دقائق",
        "order": 55,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L56",
        "courseId": "cpp-2021",
        "title": "الحلقة 56 - الدوال البرمجية (Functions) والبارامترات والتحميل الزائد (Overloading) والمؤشرات (Pointers)",
        "duration": "12 دقائق",
        "order": 56,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L57",
        "courseId": "cpp-2021",
        "title": "الحلقة 57 - الدوال البرمجية (Functions) والبارامترات والتحميل الزائد (Overloading) والمؤشرات (Pointers)",
        "duration": "8 دقائق",
        "order": 57,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L58",
        "courseId": "cpp-2021",
        "title": "الحلقة 58 - الدوال البرمجية (Functions) والبارامترات والتحميل الزائد (Overloading) والمؤشرات (Pointers)",
        "duration": "11 دقائق",
        "order": 58,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L59",
        "courseId": "cpp-2021",
        "title": "الحلقة 59 - الدوال البرمجية (Functions) والبارامترات والتحميل الزائد (Overloading) والمؤشرات (Pointers)",
        "duration": "9 دقائق",
        "order": 59,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L60",
        "courseId": "cpp-2021",
        "title": "الحلقة 60 - الدوال البرمجية (Functions) والبارامترات والتحميل الزائد (Overloading) والمؤشرات (Pointers)",
        "duration": "8 دقائق",
        "order": 60,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L61",
        "courseId": "cpp-2021",
        "title": "الحلقة 61 - الفيكتور (Vectors) وتطبيقات عملية متقدمة وبناء الكلاسات البرمجية والبرمجة كائنية التوجه OOP",
        "duration": "14 دقائق",
        "order": 61,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L62",
        "courseId": "cpp-2021",
        "title": "الحلقة 62 - الفيكتور (Vectors) وتطبيقات عملية متقدمة وبناء الكلاسات البرمجية والبرمجة كائنية التوجه OOP",
        "duration": "10 دقائق",
        "order": 62,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L63",
        "courseId": "cpp-2021",
        "title": "الحلقة 63 - الفيكتور (Vectors) وتطبيقات عملية متقدمة وبناء الكلاسات البرمجية والبرمجة كائنية التوجه OOP",
        "duration": "15 دقائق",
        "order": 63,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L64",
        "courseId": "cpp-2021",
        "title": "الحلقة 64 - الفيكتور (Vectors) وتطبيقات عملية متقدمة وبناء الكلاسات البرمجية والبرمجة كائنية التوجه OOP",
        "duration": "11 دقائق",
        "order": 64,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L65",
        "courseId": "cpp-2021",
        "title": "الحلقة 65 - الفيكتور (Vectors) وتطبيقات عملية متقدمة وبناء الكلاسات البرمجية والبرمجة كائنية التوجه OOP",
        "duration": "15 دقائق",
        "order": 65,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L66",
        "courseId": "cpp-2021",
        "title": "الحلقة 66 - الفيكتور (Vectors) وتطبيقات عملية متقدمة وبناء الكلاسات البرمجية والبرمجة كائنية التوجه OOP",
        "duration": "15 دقائق",
        "order": 66,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L67",
        "courseId": "cpp-2021",
        "title": "الحلقة 67 - الفيكتور (Vectors) وتطبيقات عملية متقدمة وبناء الكلاسات البرمجية والبرمجة كائنية التوجه OOP",
        "duration": "15 دقائق",
        "order": 67,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L68",
        "courseId": "cpp-2021",
        "title": "الحلقة 68 - الفيكتور (Vectors) وتطبيقات عملية متقدمة وبناء الكلاسات البرمجية والبرمجة كائنية التوجه OOP",
        "duration": "12 دقائق",
        "order": 68,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L69",
        "courseId": "cpp-2021",
        "title": "الحلقة 69 - الفيكتور (Vectors) وتطبيقات عملية متقدمة وبناء الكلاسات البرمجية والبرمجة كائنية التوجه OOP",
        "duration": "15 دقائق",
        "order": 69,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L70",
        "courseId": "cpp-2021",
        "title": "الحلقة 70 - الفيكتور (Vectors) وتطبيقات عملية متقدمة وبناء الكلاسات البرمجية والبرمجة كائنية التوجه OOP",
        "duration": "11 دقائق",
        "order": 70,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L71",
        "courseId": "cpp-2021",
        "title": "الحلقة 71 - الفيكتور (Vectors) وتطبيقات عملية متقدمة وبناء الكلاسات البرمجية والبرمجة كائنية التوجه OOP",
        "duration": "11 دقائق",
        "order": 71,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L72",
        "courseId": "cpp-2021",
        "title": "الحلقة 72 - الفيكتور (Vectors) وتطبيقات عملية متقدمة وبناء الكلاسات البرمجية والبرمجة كائنية التوجه OOP",
        "duration": "15 دقائق",
        "order": 72,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L73",
        "courseId": "cpp-2021",
        "title": "الحلقة 73 - الفيكتور (Vectors) وتطبيقات عملية متقدمة وبناء الكلاسات البرمجية والبرمجة كائنية التوجه OOP",
        "duration": "13 دقائق",
        "order": 73,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L74",
        "courseId": "cpp-2021",
        "title": "الحلقة 74 - الفيكتور (Vectors) وتطبيقات عملية متقدمة وبناء الكلاسات البرمجية والبرمجة كائنية التوجه OOP",
        "duration": "12 دقائق",
        "order": 74,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L75",
        "courseId": "cpp-2021",
        "title": "الحلقة 75 - الفيكتور (Vectors) وتطبيقات عملية متقدمة وبناء الكلاسات البرمجية والبرمجة كائنية التوجه OOP",
        "duration": "10 دقائق",
        "order": 75,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L76",
        "courseId": "cpp-2021",
        "title": "الحلقة 76 - الفيكتور (Vectors) وتطبيقات عملية متقدمة وبناء الكلاسات البرمجية والبرمجة كائنية التوجه OOP",
        "duration": "12 دقائق",
        "order": 76,
        "videoId": ""
      },
      {
        "id": "cpp-2021-L77",
        "courseId": "cpp-2021",
        "title": "الحلقة 77 - الفيكتور (Vectors) وتطبيقات عملية متقدمة وبناء الكلاسات البرمجية والبرمجة كائنية التوجه OOP",
        "duration": "15 دقائق",
        "order": 77,
        "videoId": ""
      }
    ]
  },
  {
    "id": "mysql-database",
    "title": "قواعد البيانات واستعلامات SQL الاحترافي",
    "description": "تعلّم تصميم قواعد البيانات العلائقية وهيكلتها باحترافية وكتابة استعلامات SQL معقدة لاستخراج البيانات والتحكم بالفهارس.",
    "category": "Back-End",
    "year": "2021",
    "duration": "10 ساعات",
    "playlistId": "PLDoPjvoNmBAzH72MTP7V0yA3eB1V47m9f",
    "lessons": [
      {
        "id": "mysql-database-L1",
        "courseId": "mysql-database",
        "title": "الحلقة 1 - مقدمة عن قواعد البيانات العلاقية وتثبيت الخادم وإنشاء قاعدة البيانات الأولى والجداول",
        "duration": "12 دقائق",
        "order": 1,
        "videoId": ""
      },
      {
        "id": "mysql-database-L2",
        "courseId": "mysql-database",
        "title": "الحلقة 2 - مقدمة عن قواعد البيانات العلاقية وتثبيت الخادم وإنشاء قاعدة البيانات الأولى والجداول",
        "duration": "14 دقائق",
        "order": 2,
        "videoId": ""
      },
      {
        "id": "mysql-database-L3",
        "courseId": "mysql-database",
        "title": "الحلقة 3 - مقدمة عن قواعد البيانات العلاقية وتثبيت الخادم وإنشاء قاعدة البيانات الأولى والجداول",
        "duration": "13 دقائق",
        "order": 3,
        "videoId": ""
      },
      {
        "id": "mysql-database-L4",
        "courseId": "mysql-database",
        "title": "الحلقة 4 - مقدمة عن قواعد البيانات العلاقية وتثبيت الخادم وإنشاء قاعدة البيانات الأولى والجداول",
        "duration": "10 دقائق",
        "order": 4,
        "videoId": ""
      },
      {
        "id": "mysql-database-L5",
        "courseId": "mysql-database",
        "title": "الحلقة 5 - مقدمة عن قواعد البيانات العلاقية وتثبيت الخادم وإنشاء قاعدة البيانات الأولى والجداول",
        "duration": "10 دقائق",
        "order": 5,
        "videoId": ""
      },
      {
        "id": "mysql-database-L6",
        "courseId": "mysql-database",
        "title": "الحلقة 6 - مقدمة عن قواعد البيانات العلاقية وتثبيت الخادم وإنشاء قاعدة البيانات الأولى والجداول",
        "duration": "15 دقائق",
        "order": 6,
        "videoId": ""
      },
      {
        "id": "mysql-database-L7",
        "courseId": "mysql-database",
        "title": "الحلقة 7 - أنواع البيانات في SQL والقيود (Constraints) مثل Primary Key و Foreign Key",
        "duration": "11 دقائق",
        "order": 7,
        "videoId": ""
      },
      {
        "id": "mysql-database-L8",
        "courseId": "mysql-database",
        "title": "الحلقة 8 - أنواع البيانات في SQL والقيود (Constraints) مثل Primary Key و Foreign Key",
        "duration": "9 دقائق",
        "order": 8,
        "videoId": ""
      },
      {
        "id": "mysql-database-L9",
        "courseId": "mysql-database",
        "title": "الحلقة 9 - أنواع البيانات في SQL والقيود (Constraints) مثل Primary Key و Foreign Key",
        "duration": "9 دقائق",
        "order": 9,
        "videoId": ""
      },
      {
        "id": "mysql-database-L10",
        "courseId": "mysql-database",
        "title": "الحلقة 10 - أنواع البيانات في SQL والقيود (Constraints) مثل Primary Key و Foreign Key",
        "duration": "13 دقائق",
        "order": 10,
        "videoId": ""
      },
      {
        "id": "mysql-database-L11",
        "courseId": "mysql-database",
        "title": "الحلقة 11 - أنواع البيانات في SQL والقيود (Constraints) مثل Primary Key و Foreign Key",
        "duration": "12 دقائق",
        "order": 11,
        "videoId": ""
      },
      {
        "id": "mysql-database-L12",
        "courseId": "mysql-database",
        "title": "الحلقة 12 - أنواع البيانات في SQL والقيود (Constraints) مثل Primary Key و Foreign Key",
        "duration": "8 دقائق",
        "order": 12,
        "videoId": ""
      },
      {
        "id": "mysql-database-L13",
        "courseId": "mysql-database",
        "title": "الحلقة 13 - أوامر لغة الاستعلام (SELECT, INSERT, UPDATE, DELETE) والتحكم بالفهرسة",
        "duration": "12 دقائق",
        "order": 13,
        "videoId": ""
      },
      {
        "id": "mysql-database-L14",
        "courseId": "mysql-database",
        "title": "الحلقة 14 - أوامر لغة الاستعلام (SELECT, INSERT, UPDATE, DELETE) والتحكم بالفهرسة",
        "duration": "12 دقائق",
        "order": 14,
        "videoId": ""
      },
      {
        "id": "mysql-database-L15",
        "courseId": "mysql-database",
        "title": "الحلقة 15 - أوامر لغة الاستعلام (SELECT, INSERT, UPDATE, DELETE) والتحكم بالفهرسة",
        "duration": "11 دقائق",
        "order": 15,
        "videoId": ""
      },
      {
        "id": "mysql-database-L16",
        "courseId": "mysql-database",
        "title": "الحلقة 16 - أوامر لغة الاستعلام (SELECT, INSERT, UPDATE, DELETE) والتحكم بالفهرسة",
        "duration": "15 دقائق",
        "order": 16,
        "videoId": ""
      },
      {
        "id": "mysql-database-L17",
        "courseId": "mysql-database",
        "title": "الحلقة 17 - أوامر لغة الاستعلام (SELECT, INSERT, UPDATE, DELETE) والتحكم بالفهرسة",
        "duration": "11 دقائق",
        "order": 17,
        "videoId": ""
      },
      {
        "id": "mysql-database-L18",
        "courseId": "mysql-database",
        "title": "الحلقة 18 - أوامر لغة الاستعلام (SELECT, INSERT, UPDATE, DELETE) والتحكم بالفهرسة",
        "duration": "10 دقائق",
        "order": 18,
        "videoId": ""
      },
      {
        "id": "mysql-database-L19",
        "courseId": "mysql-database",
        "title": "الحلقة 19 - العلاقات المتقدمة والربط بين الجداول (JOINS) وتحسين الأداء وعمليات النسخ الاحتياطي",
        "duration": "9 دقائق",
        "order": 19,
        "videoId": ""
      },
      {
        "id": "mysql-database-L20",
        "courseId": "mysql-database",
        "title": "الحلقة 20 - العلاقات المتقدمة والربط بين الجداول (JOINS) وتحسين الأداء وعمليات النسخ الاحتياطي",
        "duration": "15 دقائق",
        "order": 20,
        "videoId": ""
      },
      {
        "id": "mysql-database-L21",
        "courseId": "mysql-database",
        "title": "الحلقة 21 - العلاقات المتقدمة والربط بين الجداول (JOINS) وتحسين الأداء وعمليات النسخ الاحتياطي",
        "duration": "15 دقائق",
        "order": 21,
        "videoId": ""
      },
      {
        "id": "mysql-database-L22",
        "courseId": "mysql-database",
        "title": "الحلقة 22 - العلاقات المتقدمة والربط بين الجداول (JOINS) وتحسين الأداء وعمليات النسخ الاحتياطي",
        "duration": "9 دقائق",
        "order": 22,
        "videoId": ""
      },
      {
        "id": "mysql-database-L23",
        "courseId": "mysql-database",
        "title": "الحلقة 23 - العلاقات المتقدمة والربط بين الجداول (JOINS) وتحسين الأداء وعمليات النسخ الاحتياطي",
        "duration": "14 دقائق",
        "order": 23,
        "videoId": ""
      },
      {
        "id": "mysql-database-L24",
        "courseId": "mysql-database",
        "title": "الحلقة 24 - العلاقات المتقدمة والربط بين الجداول (JOINS) وتحسين الأداء وعمليات النسخ الاحتياطي",
        "duration": "11 دقائق",
        "order": 24,
        "videoId": ""
      },
      {
        "id": "mysql-database-L25",
        "courseId": "mysql-database",
        "title": "الحلقة 25 - العلاقات المتقدمة والربط بين الجداول (JOINS) وتحسين الأداء وعمليات النسخ الاحتياطي",
        "duration": "15 دقائق",
        "order": 25,
        "videoId": ""
      },
      {
        "id": "mysql-database-L26",
        "courseId": "mysql-database",
        "title": "الحلقة 26 - العلاقات المتقدمة والربط بين الجداول (JOINS) وتحسين الأداء وعمليات النسخ الاحتياطي",
        "duration": "14 دقائق",
        "order": 26,
        "videoId": ""
      }
    ]
  },
  {
    "id": "jest-testing",
    "title": "فحص واختبار الأكواد Jest / Unit Testing",
    "description": "كورس ممتاز لفهم هندسة جودة الأكواد. ستتعلم كتابة اختبارات آلية للتحقق من سلامة الدوال والمكونات البرمجية وتكاملها.",
    "category": "Quality Assurance",
    "year": "2021",
    "duration": "6 ساعات",
    "playlistId": "PLDoPjvoNmBAxlVlI0Dcl77G0Lidm9bV0G",
    "lessons": [
      {
        "id": "jest-testing-L1",
        "courseId": "jest-testing",
        "title": "الحلقة 1 - مقدمة عن أهمية الاختبار وتثبيت مكتبة Jest وضبط مشروع الاختبار الأول",
        "duration": "12 دقائق",
        "order": 1,
        "videoId": ""
      },
      {
        "id": "jest-testing-L2",
        "courseId": "jest-testing",
        "title": "الحلقة 2 - مقدمة عن أهمية الاختبار وتثبيت مكتبة Jest وضبط مشروع الاختبار الأول",
        "duration": "15 دقائق",
        "order": 2,
        "videoId": ""
      },
      {
        "id": "jest-testing-L3",
        "courseId": "jest-testing",
        "title": "الحلقة 3 - مقدمة عن أهمية الاختبار وتثبيت مكتبة Jest وضبط مشروع الاختبار الأول",
        "duration": "13 دقائق",
        "order": 3,
        "videoId": ""
      },
      {
        "id": "jest-testing-L4",
        "courseId": "jest-testing",
        "title": "الحلقة 4 - مقدمة عن أهمية الاختبار وتثبيت مكتبة Jest وضبط مشروع الاختبار الأول",
        "duration": "10 دقائق",
        "order": 4,
        "videoId": ""
      },
      {
        "id": "jest-testing-L5",
        "courseId": "jest-testing",
        "title": "الحلقة 5 - مقدمة عن أهمية الاختبار وتثبيت مكتبة Jest وضبط مشروع الاختبار الأول",
        "duration": "15 دقائق",
        "order": 5,
        "videoId": ""
      },
      {
        "id": "jest-testing-L6",
        "courseId": "jest-testing",
        "title": "الحلقة 6 - المطابقات الأساسية (Matchers) للتحقق من الأعداد والنصوص والمصفوفات والكائنات",
        "duration": "13 دقائق",
        "order": 6,
        "videoId": ""
      },
      {
        "id": "jest-testing-L7",
        "courseId": "jest-testing",
        "title": "الحلقة 7 - المطابقات الأساسية (Matchers) للتحقق من الأعداد والنصوص والمصفوفات والكائنات",
        "duration": "10 دقائق",
        "order": 7,
        "videoId": ""
      },
      {
        "id": "jest-testing-L8",
        "courseId": "jest-testing",
        "title": "الحلقة 8 - المطابقات الأساسية (Matchers) للتحقق من الأعداد والنصوص والمصفوفات والكائنات",
        "duration": "13 دقائق",
        "order": 8,
        "videoId": ""
      },
      {
        "id": "jest-testing-L9",
        "courseId": "jest-testing",
        "title": "الحلقة 9 - المطابقات الأساسية (Matchers) للتحقق من الأعداد والنصوص والمصفوفات والكائنات",
        "duration": "13 دقائق",
        "order": 9,
        "videoId": ""
      },
      {
        "id": "jest-testing-L10",
        "courseId": "jest-testing",
        "title": "الحلقة 10 - المطابقات الأساسية (Matchers) للتحقق من الأعداد والنصوص والمصفوفات والكائنات",
        "duration": "9 دقائق",
        "order": 10,
        "videoId": ""
      },
      {
        "id": "jest-testing-L11",
        "courseId": "jest-testing",
        "title": "الحلقة 11 - اختبار الدوال غير المتزامنة ومفهوم الـ Mocking لمحاكاة الـ APIs الخارجية",
        "duration": "11 دقائق",
        "order": 11,
        "videoId": ""
      },
      {
        "id": "jest-testing-L12",
        "courseId": "jest-testing",
        "title": "الحلقة 12 - اختبار الدوال غير المتزامنة ومفهوم الـ Mocking لمحاكاة الـ APIs الخارجية",
        "duration": "11 دقائق",
        "order": 12,
        "videoId": ""
      },
      {
        "id": "jest-testing-L13",
        "courseId": "jest-testing",
        "title": "الحلقة 13 - اختبار الدوال غير المتزامنة ومفهوم الـ Mocking لمحاكاة الـ APIs الخارجية",
        "duration": "12 دقائق",
        "order": 13,
        "videoId": ""
      },
      {
        "id": "jest-testing-L14",
        "courseId": "jest-testing",
        "title": "الحلقة 14 - اختبار الدوال غير المتزامنة ومفهوم الـ Mocking لمحاكاة الـ APIs الخارجية",
        "duration": "14 دقائق",
        "order": 14,
        "videoId": ""
      },
      {
        "id": "jest-testing-L15",
        "courseId": "jest-testing",
        "title": "الحلقة 15 - تقارير تغطية الاختبارات (Coverage Reports) والاختبار التلقائي مع أدوات البناء المستمر",
        "duration": "13 دقائق",
        "order": 15,
        "videoId": ""
      },
      {
        "id": "jest-testing-L16",
        "courseId": "jest-testing",
        "title": "الحلقة 16 - تقارير تغطية الاختبارات (Coverage Reports) والاختبار التلقائي مع أدوات البناء المستمر",
        "duration": "15 دقائق",
        "order": 16,
        "videoId": ""
      },
      {
        "id": "jest-testing-L17",
        "courseId": "jest-testing",
        "title": "الحلقة 17 - تقارير تغطية الاختبارات (Coverage Reports) والاختبار التلقائي مع أدوات البناء المستمر",
        "duration": "11 دقائق",
        "order": 17,
        "videoId": ""
      },
      {
        "id": "jest-testing-L18",
        "courseId": "jest-testing",
        "title": "الحلقة 18 - تقارير تغطية الاختبارات (Coverage Reports) والاختبار التلقائي مع أدوات البناء المستمر",
        "duration": "11 دقائق",
        "order": 18,
        "videoId": ""
      }
    ]
  },
  {
    "id": "next-js",
    "title": "إطار العمل الحديث لـ React (Next.js)",
    "description": "ابنِ تطبيقات ويب فائقة الأداء وصديقة لمحركات البحث (SEO) باستخدام أحدث إصدارات Next.js وخصائص الـ Server Components والـ File Routing.",
    "category": "Front-End",
    "year": "2022",
    "duration": "8 ساعات",
    "playlistId": "PLDoPjvoNmBAwD_bM72_tAL-z_7v19Nf8o",
    "lessons": [
      {
        "id": "next-js-L1",
        "courseId": "next-js",
        "title": "الحلقة 1 - مقدمة عن Next.js ومفهوم الـ SSR والـ SSG وإعداد بيئة التطوير",
        "duration": "10 دقائق",
        "order": 1,
        "videoId": ""
      },
      {
        "id": "next-js-L2",
        "courseId": "next-js",
        "title": "الحلقة 2 - مقدمة عن Next.js ومفهوم الـ SSR والـ SSG وإعداد بيئة التطوير",
        "duration": "14 دقائق",
        "order": 2,
        "videoId": ""
      },
      {
        "id": "next-js-L3",
        "courseId": "next-js",
        "title": "الحلقة 3 - مقدمة عن Next.js ومفهوم الـ SSR والـ SSG وإعداد بيئة التطوير",
        "duration": "10 دقائق",
        "order": 3,
        "videoId": ""
      },
      {
        "id": "next-js-L4",
        "courseId": "next-js",
        "title": "الحلقة 4 - مقدمة عن Next.js ومفهوم الـ SSR والـ SSG وإعداد بيئة التطوير",
        "duration": "14 دقائق",
        "order": 4,
        "videoId": ""
      },
      {
        "id": "next-js-L5",
        "courseId": "next-js",
        "title": "الحلقة 5 - نظام التوجيه المبني على الملفات (App Router) والصفحات المتداخلة والـ Layouts",
        "duration": "8 دقائق",
        "order": 5,
        "videoId": ""
      },
      {
        "id": "next-js-L6",
        "courseId": "next-js",
        "title": "الحلقة 6 - نظام التوجيه المبني على الملفات (App Router) والصفحات المتداخلة والـ Layouts",
        "duration": "10 دقائق",
        "order": 6,
        "videoId": ""
      },
      {
        "id": "next-js-L7",
        "courseId": "next-js",
        "title": "الحلقة 7 - نظام التوجيه المبني على الملفات (App Router) والصفحات المتداخلة والـ Layouts",
        "duration": "15 دقائق",
        "order": 7,
        "videoId": ""
      },
      {
        "id": "next-js-L8",
        "courseId": "next-js",
        "title": "الحلقة 8 - نظام التوجيه المبني على الملفات (App Router) والصفحات المتداخلة والـ Layouts",
        "duration": "15 دقائق",
        "order": 8,
        "videoId": ""
      },
      {
        "id": "next-js-L9",
        "courseId": "next-js",
        "title": "الحلقة 9 - جلب البيانات (Data Fetching) في مكونات السيرفر والعميل وتخزينها المؤقت",
        "duration": "14 دقائق",
        "order": 9,
        "videoId": ""
      },
      {
        "id": "next-js-L10",
        "courseId": "next-js",
        "title": "الحلقة 10 - جلب البيانات (Data Fetching) في مكونات السيرفر والعميل وتخزينها المؤقت",
        "duration": "11 دقائق",
        "order": 10,
        "videoId": ""
      },
      {
        "id": "next-js-L11",
        "courseId": "next-js",
        "title": "الحلقة 11 - جلب البيانات (Data Fetching) في مكونات السيرفر والعميل وتخزينها المؤقت",
        "duration": "13 دقائق",
        "order": 11,
        "videoId": ""
      },
      {
        "id": "next-js-L12",
        "courseId": "next-js",
        "title": "الحلقة 12 - تطبيقات الـ API Routes وبناء السيرفر بداخل التطبيق وتصدير ورفع المشروع السحابي",
        "duration": "10 دقائق",
        "order": 12,
        "videoId": ""
      },
      {
        "id": "next-js-L13",
        "courseId": "next-js",
        "title": "الحلقة 13 - تطبيقات الـ API Routes وبناء السيرفر بداخل التطبيق وتصدير ورفع المشروع السحابي",
        "duration": "14 دقائق",
        "order": 13,
        "videoId": ""
      },
      {
        "id": "next-js-L14",
        "courseId": "next-js",
        "title": "الحلقة 14 - تطبيقات الـ API Routes وبناء السيرفر بداخل التطبيق وتصدير ورفع المشروع السحابي",
        "duration": "13 دقائق",
        "order": 14,
        "videoId": ""
      },
      {
        "id": "next-js-L15",
        "courseId": "next-js",
        "title": "الحلقة 15 - تطبيقات الـ API Routes وبناء السيرفر بداخل التطبيق وتصدير ورفع المشروع السحابي",
        "duration": "10 دقائق",
        "order": 15,
        "videoId": ""
      }
    ]
  },
  {
    "id": "node-express",
    "title": "تطوير سيرفرات ومخدمات الويب بـ Node.js & Express",
    "description": "انتقل لعالم الـ Full-Stack الحقيقي واكتب أكواد خلفية المواقع بـ JavaScript. ستتعلم التعامل مع الطلبات والملفات وبناء الـ RESTful API.",
    "category": "Back-End",
    "year": "2022",
    "duration": "12 ساعة",
    "playlistId": "PLDoPjvoNmBAyM17-A6K3V0N_M-3wX0XUa",
    "lessons": [
      {
        "id": "node-express-L1",
        "courseId": "node-express",
        "title": "الحلقة 1 - مقدمة عن بيئة تشغيل Node.js وإدارة الحزم عبر npm وفهم كائن التطوير الرئيسي",
        "duration": "8 دقائق",
        "order": 1,
        "videoId": ""
      },
      {
        "id": "node-express-L2",
        "courseId": "node-express",
        "title": "الحلقة 2 - مقدمة عن بيئة تشغيل Node.js وإدارة الحزم عبر npm وفهم كائن التطوير الرئيسي",
        "duration": "13 دقائق",
        "order": 2,
        "videoId": ""
      },
      {
        "id": "node-express-L3",
        "courseId": "node-express",
        "title": "الحلقة 3 - مقدمة عن بيئة تشغيل Node.js وإدارة الحزم عبر npm وفهم كائن التطوير الرئيسي",
        "duration": "11 دقائق",
        "order": 3,
        "videoId": ""
      },
      {
        "id": "node-express-L4",
        "courseId": "node-express",
        "title": "الحلقة 4 - مقدمة عن بيئة تشغيل Node.js وإدارة الحزم عبر npm وفهم كائن التطوير الرئيسي",
        "duration": "8 دقائق",
        "order": 4,
        "videoId": ""
      },
      {
        "id": "node-express-L5",
        "courseId": "node-express",
        "title": "الحلقة 5 - مقدمة عن بيئة تشغيل Node.js وإدارة الحزم عبر npm وفهم كائن التطوير الرئيسي",
        "duration": "11 دقائق",
        "order": 5,
        "videoId": ""
      },
      {
        "id": "node-express-L6",
        "courseId": "node-express",
        "title": "الحلقة 6 - مقدمة عن بيئة تشغيل Node.js وإدارة الحزم عبر npm وفهم كائن التطوير الرئيسي",
        "duration": "15 دقائق",
        "order": 6,
        "videoId": ""
      },
      {
        "id": "node-express-L7",
        "courseId": "node-express",
        "title": "الحلقة 7 - نظام الملفات (FS Module) والـ Path والـ Event Emitter لبناء تطبيقات حية",
        "duration": "13 دقائق",
        "order": 7,
        "videoId": ""
      },
      {
        "id": "node-express-L8",
        "courseId": "node-express",
        "title": "الحلقة 8 - نظام الملفات (FS Module) والـ Path والـ Event Emitter لبناء تطبيقات حية",
        "duration": "9 دقائق",
        "order": 8,
        "videoId": ""
      },
      {
        "id": "node-express-L9",
        "courseId": "node-express",
        "title": "الحلقة 9 - نظام الملفات (FS Module) والـ Path والـ Event Emitter لبناء تطبيقات حية",
        "duration": "9 دقائق",
        "order": 9,
        "videoId": ""
      },
      {
        "id": "node-express-L10",
        "courseId": "node-express",
        "title": "الحلقة 10 - نظام الملفات (FS Module) والـ Path والـ Event Emitter لبناء تطبيقات حية",
        "duration": "9 دقائق",
        "order": 10,
        "videoId": ""
      },
      {
        "id": "node-express-L11",
        "courseId": "node-express",
        "title": "الحلقة 11 - نظام الملفات (FS Module) والـ Path والـ Event Emitter لبناء تطبيقات حية",
        "duration": "14 دقائق",
        "order": 11,
        "videoId": ""
      },
      {
        "id": "node-express-L12",
        "courseId": "node-express",
        "title": "الحلقة 12 - نظام الملفات (FS Module) والـ Path والـ Event Emitter لبناء تطبيقات حية",
        "duration": "8 دقائق",
        "order": 12,
        "videoId": ""
      },
      {
        "id": "node-express-L13",
        "courseId": "node-express",
        "title": "الحلقة 13 - إعداد خادم الويب بـ Express وإدارة المسارات والتحكم برؤوس الطلبات ومخرجات الاستجابة",
        "duration": "14 دقائق",
        "order": 13,
        "videoId": ""
      },
      {
        "id": "node-express-L14",
        "courseId": "node-express",
        "title": "الحلقة 14 - إعداد خادم الويب بـ Express وإدارة المسارات والتحكم برؤوس الطلبات ومخرجات الاستجابة",
        "duration": "15 دقائق",
        "order": 14,
        "videoId": ""
      },
      {
        "id": "node-express-L15",
        "courseId": "node-express",
        "title": "الحلقة 15 - إعداد خادم الويب بـ Express وإدارة المسارات والتحكم برؤوس الطلبات ومخرجات الاستجابة",
        "duration": "14 دقائق",
        "order": 15,
        "videoId": ""
      },
      {
        "id": "node-express-L16",
        "courseId": "node-express",
        "title": "الحلقة 16 - إعداد خادم الويب بـ Express وإدارة المسارات والتحكم برؤوس الطلبات ومخرجات الاستجابة",
        "duration": "14 دقائق",
        "order": 16,
        "videoId": ""
      },
      {
        "id": "node-express-L17",
        "courseId": "node-express",
        "title": "الحلقة 17 - إعداد خادم الويب بـ Express وإدارة المسارات والتحكم برؤوس الطلبات ومخرجات الاستجابة",
        "duration": "11 دقائق",
        "order": 17,
        "videoId": ""
      },
      {
        "id": "node-express-L18",
        "courseId": "node-express",
        "title": "الحلقة 18 - إعداد خادم الويب بـ Express وإدارة المسارات والتحكم برؤوس الطلبات ومخرجات الاستجابة",
        "duration": "13 دقائق",
        "order": 18,
        "videoId": ""
      },
      {
        "id": "node-express-L19",
        "courseId": "node-express",
        "title": "الحلقة 19 - البرمجيات الوسيطة Middlewares وربط الواجهات وتأمين وتمرير البيانات وبناء RESTful API",
        "duration": "13 دقائق",
        "order": 19,
        "videoId": ""
      },
      {
        "id": "node-express-L20",
        "courseId": "node-express",
        "title": "الحلقة 20 - البرمجيات الوسيطة Middlewares وربط الواجهات وتأمين وتمرير البيانات وبناء RESTful API",
        "duration": "8 دقائق",
        "order": 20,
        "videoId": ""
      },
      {
        "id": "node-express-L21",
        "courseId": "node-express",
        "title": "الحلقة 21 - البرمجيات الوسيطة Middlewares وربط الواجهات وتأمين وتمرير البيانات وبناء RESTful API",
        "duration": "15 دقائق",
        "order": 21,
        "videoId": ""
      },
      {
        "id": "node-express-L22",
        "courseId": "node-express",
        "title": "الحلقة 22 - البرمجيات الوسيطة Middlewares وربط الواجهات وتأمين وتمرير البيانات وبناء RESTful API",
        "duration": "8 دقائق",
        "order": 22,
        "videoId": ""
      },
      {
        "id": "node-express-L23",
        "courseId": "node-express",
        "title": "الحلقة 23 - البرمجيات الوسيطة Middlewares وربط الواجهات وتأمين وتمرير البيانات وبناء RESTful API",
        "duration": "15 دقائق",
        "order": 23,
        "videoId": ""
      },
      {
        "id": "node-express-L24",
        "courseId": "node-express",
        "title": "الحلقة 24 - البرمجيات الوسيطة Middlewares وربط الواجهات وتأمين وتمرير البيانات وبناء RESTful API",
        "duration": "14 دقائق",
        "order": 24,
        "videoId": ""
      },
      {
        "id": "node-express-L25",
        "courseId": "node-express",
        "title": "الحلقة 25 - البرمجيات الوسيطة Middlewares وربط الواجهات وتأمين وتمرير البيانات وبناء RESTful API",
        "duration": "15 دقائق",
        "order": 25,
        "videoId": ""
      }
    ]
  },
  {
    "id": "vue-js",
    "title": "كورس إطار العمل التفاعلي Vue.js",
    "description": "ابنِ تطبيقات ويب متجاوبة وجذابة بكل سهولة وبساطة باستخدام Vue.js. ستتعلم الـ Directives والـ Custom Components والـ Reactivity.",
    "category": "Front-End",
    "year": "2021",
    "duration": "15 ساعة",
    "playlistId": "PLDoPjvoNmBAxr5AitP9U0_I7K97x6W6-f",
    "lessons": [
      {
        "id": "vue-js-L1",
        "courseId": "vue-js",
        "title": "الحلقة 1 - مقدمة لـ Vue.js واستخدامها كـ CDN وتثبيت بيئة عمل الـ CLI والمكونات الفردية",
        "duration": "13 دقائق",
        "order": 1,
        "videoId": ""
      },
      {
        "id": "vue-js-L2",
        "courseId": "vue-js",
        "title": "الحلقة 2 - مقدمة لـ Vue.js واستخدامها كـ CDN وتثبيت بيئة عمل الـ CLI والمكونات الفردية",
        "duration": "12 دقائق",
        "order": 2,
        "videoId": ""
      },
      {
        "id": "vue-js-L3",
        "courseId": "vue-js",
        "title": "الحلقة 3 - مقدمة لـ Vue.js واستخدامها كـ CDN وتثبيت بيئة عمل الـ CLI والمكونات الفردية",
        "duration": "8 دقائق",
        "order": 3,
        "videoId": ""
      },
      {
        "id": "vue-js-L4",
        "courseId": "vue-js",
        "title": "الحلقة 4 - مقدمة لـ Vue.js واستخدامها كـ CDN وتثبيت بيئة عمل الـ CLI والمكونات الفردية",
        "duration": "15 دقائق",
        "order": 4,
        "videoId": ""
      },
      {
        "id": "vue-js-L5",
        "courseId": "vue-js",
        "title": "الحلقة 5 - مقدمة لـ Vue.js واستخدامها كـ CDN وتثبيت بيئة عمل الـ CLI والمكونات الفردية",
        "duration": "14 دقائق",
        "order": 5,
        "videoId": ""
      },
      {
        "id": "vue-js-L6",
        "courseId": "vue-js",
        "title": "الحلقة 6 - مقدمة لـ Vue.js واستخدامها كـ CDN وتثبيت بيئة عمل الـ CLI والمكونات الفردية",
        "duration": "9 دقائق",
        "order": 6,
        "videoId": ""
      },
      {
        "id": "vue-js-L7",
        "courseId": "vue-js",
        "title": "الحلقة 7 - مقدمة لـ Vue.js واستخدامها كـ CDN وتثبيت بيئة عمل الـ CLI والمكونات الفردية",
        "duration": "13 دقائق",
        "order": 7,
        "videoId": ""
      },
      {
        "id": "vue-js-L8",
        "courseId": "vue-js",
        "title": "الحلقة 8 - مقدمة لـ Vue.js واستخدامها كـ CDN وتثبيت بيئة عمل الـ CLI والمكونات الفردية",
        "duration": "8 دقائق",
        "order": 8,
        "videoId": ""
      },
      {
        "id": "vue-js-L9",
        "courseId": "vue-js",
        "title": "الحلقة 9 - موجهات Vue (v-if, v-for, v-model, v-bind, v-on) والربط الثنائي للبيانات بالتفصيل",
        "duration": "12 دقائق",
        "order": 9,
        "videoId": ""
      },
      {
        "id": "vue-js-L10",
        "courseId": "vue-js",
        "title": "الحلقة 10 - موجهات Vue (v-if, v-for, v-model, v-bind, v-on) والربط الثنائي للبيانات بالتفصيل",
        "duration": "13 دقائق",
        "order": 10,
        "videoId": ""
      },
      {
        "id": "vue-js-L11",
        "courseId": "vue-js",
        "title": "الحلقة 11 - موجهات Vue (v-if, v-for, v-model, v-bind, v-on) والربط الثنائي للبيانات بالتفصيل",
        "duration": "12 دقائق",
        "order": 11,
        "videoId": ""
      },
      {
        "id": "vue-js-L12",
        "courseId": "vue-js",
        "title": "الحلقة 12 - موجهات Vue (v-if, v-for, v-model, v-bind, v-on) والربط الثنائي للبيانات بالتفصيل",
        "duration": "12 دقائق",
        "order": 12,
        "videoId": ""
      },
      {
        "id": "vue-js-L13",
        "courseId": "vue-js",
        "title": "الحلقة 13 - موجهات Vue (v-if, v-for, v-model, v-bind, v-on) والربط الثنائي للبيانات بالتفصيل",
        "duration": "10 دقائق",
        "order": 13,
        "videoId": ""
      },
      {
        "id": "vue-js-L14",
        "courseId": "vue-js",
        "title": "الحلقة 14 - موجهات Vue (v-if, v-for, v-model, v-bind, v-on) والربط الثنائي للبيانات بالتفصيل",
        "duration": "9 دقائق",
        "order": 14,
        "videoId": ""
      },
      {
        "id": "vue-js-L15",
        "courseId": "vue-js",
        "title": "الحلقة 15 - موجهات Vue (v-if, v-for, v-model, v-bind, v-on) والربط الثنائي للبيانات بالتفصيل",
        "duration": "13 دقائق",
        "order": 15,
        "videoId": ""
      },
      {
        "id": "vue-js-L16",
        "courseId": "vue-js",
        "title": "الحلقة 16 - موجهات Vue (v-if, v-for, v-model, v-bind, v-on) والربط الثنائي للبيانات بالتفصيل",
        "duration": "12 دقائق",
        "order": 16,
        "videoId": ""
      },
      {
        "id": "vue-js-L17",
        "courseId": "vue-js",
        "title": "الحلقة 17 - الفوارق بين الـ Options API والـ Composition API الحديثة وإدارة الأحداث",
        "duration": "13 دقائق",
        "order": 17,
        "videoId": ""
      },
      {
        "id": "vue-js-L18",
        "courseId": "vue-js",
        "title": "الحلقة 18 - الفوارق بين الـ Options API والـ Composition API الحديثة وإدارة الأحداث",
        "duration": "8 دقائق",
        "order": 18,
        "videoId": ""
      },
      {
        "id": "vue-js-L19",
        "courseId": "vue-js",
        "title": "الحلقة 19 - الفوارق بين الـ Options API والـ Composition API الحديثة وإدارة الأحداث",
        "duration": "13 دقائق",
        "order": 19,
        "videoId": ""
      },
      {
        "id": "vue-js-L20",
        "courseId": "vue-js",
        "title": "الحلقة 20 - الفوارق بين الـ Options API والـ Composition API الحديثة وإدارة الأحداث",
        "duration": "13 دقائق",
        "order": 20,
        "videoId": ""
      },
      {
        "id": "vue-js-L21",
        "courseId": "vue-js",
        "title": "الحلقة 21 - الفوارق بين الـ Options API والـ Composition API الحديثة وإدارة الأحداث",
        "duration": "14 دقائق",
        "order": 21,
        "videoId": ""
      },
      {
        "id": "vue-js-L22",
        "courseId": "vue-js",
        "title": "الحلقة 22 - الفوارق بين الـ Options API والـ Composition API الحديثة وإدارة الأحداث",
        "duration": "15 دقائق",
        "order": 22,
        "videoId": ""
      },
      {
        "id": "vue-js-L23",
        "courseId": "vue-js",
        "title": "الحلقة 23 - الفوارق بين الـ Options API والـ Composition API الحديثة وإدارة الأحداث",
        "duration": "11 دقائق",
        "order": 23,
        "videoId": ""
      },
      {
        "id": "vue-js-L24",
        "courseId": "vue-js",
        "title": "الحلقة 24 - الفوارق بين الـ Options API والـ Composition API الحديثة وإدارة الأحداث",
        "duration": "11 دقائق",
        "order": 24,
        "videoId": ""
      },
      {
        "id": "vue-js-L25",
        "courseId": "vue-js",
        "title": "الحلقة 25 - الفوارق بين الـ Options API والـ Composition API الحديثة وإدارة الأحداث",
        "duration": "14 دقائق",
        "order": 25,
        "videoId": ""
      },
      {
        "id": "vue-js-L26",
        "courseId": "vue-js",
        "title": "الحلقة 26 - نظام التوجيه Vue Router وإدارة الحالات بـ Pinia وجلب البيانات وتطبيق متجر مصغر",
        "duration": "15 دقائق",
        "order": 26,
        "videoId": ""
      },
      {
        "id": "vue-js-L27",
        "courseId": "vue-js",
        "title": "الحلقة 27 - نظام التوجيه Vue Router وإدارة الحالات بـ Pinia وجلب البيانات وتطبيق متجر مصغر",
        "duration": "13 دقائق",
        "order": 27,
        "videoId": ""
      },
      {
        "id": "vue-js-L28",
        "courseId": "vue-js",
        "title": "الحلقة 28 - نظام التوجيه Vue Router وإدارة الحالات بـ Pinia وجلب البيانات وتطبيق متجر مصغر",
        "duration": "13 دقائق",
        "order": 28,
        "videoId": ""
      },
      {
        "id": "vue-js-L29",
        "courseId": "vue-js",
        "title": "الحلقة 29 - نظام التوجيه Vue Router وإدارة الحالات بـ Pinia وجلب البيانات وتطبيق متجر مصغر",
        "duration": "14 دقائق",
        "order": 29,
        "videoId": ""
      },
      {
        "id": "vue-js-L30",
        "courseId": "vue-js",
        "title": "الحلقة 30 - نظام التوجيه Vue Router وإدارة الحالات بـ Pinia وجلب البيانات وتطبيق متجر مصغر",
        "duration": "11 دقائق",
        "order": 30,
        "videoId": ""
      },
      {
        "id": "vue-js-L31",
        "courseId": "vue-js",
        "title": "الحلقة 31 - نظام التوجيه Vue Router وإدارة الحالات بـ Pinia وجلب البيانات وتطبيق متجر مصغر",
        "duration": "8 دقائق",
        "order": 31,
        "videoId": ""
      },
      {
        "id": "vue-js-L32",
        "courseId": "vue-js",
        "title": "الحلقة 32 - نظام التوجيه Vue Router وإدارة الحالات بـ Pinia وجلب البيانات وتطبيق متجر مصغر",
        "duration": "8 دقائق",
        "order": 32,
        "videoId": ""
      },
      {
        "id": "vue-js-L33",
        "courseId": "vue-js",
        "title": "الحلقة 33 - نظام التوجيه Vue Router وإدارة الحالات بـ Pinia وجلب البيانات وتطبيق متجر مصغر",
        "duration": "10 دقائق",
        "order": 33,
        "videoId": ""
      },
      {
        "id": "vue-js-L34",
        "courseId": "vue-js",
        "title": "الحلقة 34 - نظام التوجيه Vue Router وإدارة الحالات بـ Pinia وجلب البيانات وتطبيق متجر مصغر",
        "duration": "12 دقائق",
        "order": 34,
        "videoId": ""
      },
      {
        "id": "vue-js-L35",
        "courseId": "vue-js",
        "title": "الحلقة 35 - نظام التوجيه Vue Router وإدارة الحالات بـ Pinia وجلب البيانات وتطبيق متجر مصغر",
        "duration": "10 دقائق",
        "order": 35,
        "videoId": ""
      }
    ]
  },
  {
    "id": "angular",
    "title": "كورس إطار العمل المتكامل لإنشاء التطبيقات Angular",
    "description": "إطار العمل المفضل للشركات والمؤسسات الكبرى. ستتعلم هيكلة التطبيق بطرق منظمة بالاعتماد على TypeScript والمكونات وحقن الخدمات.",
    "category": "Front-End",
    "year": "2021",
    "duration": "18 ساعة",
    "playlistId": "PLDoPjvoNmBAxl_48Vd8M36wQWbyhL7f3e",
    "lessons": [
      {
        "id": "angular-L1",
        "courseId": "angular",
        "title": "الحلقة 1 - مقدمة لـ Angular وتجهيز بيئة العمل عبر Angular CLI وبنية مجلدات المشروع الأول",
        "duration": "11 دقائق",
        "order": 1,
        "videoId": ""
      },
      {
        "id": "angular-L2",
        "courseId": "angular",
        "title": "الحلقة 2 - مقدمة لـ Angular وتجهيز بيئة العمل عبر Angular CLI وبنية مجلدات المشروع الأول",
        "duration": "9 دقائق",
        "order": 2,
        "videoId": ""
      },
      {
        "id": "angular-L3",
        "courseId": "angular",
        "title": "الحلقة 3 - مقدمة لـ Angular وتجهيز بيئة العمل عبر Angular CLI وبنية مجلدات المشروع الأول",
        "duration": "13 دقائق",
        "order": 3,
        "videoId": ""
      },
      {
        "id": "angular-L4",
        "courseId": "angular",
        "title": "الحلقة 4 - مقدمة لـ Angular وتجهيز بيئة العمل عبر Angular CLI وبنية مجلدات المشروع الأول",
        "duration": "12 دقائق",
        "order": 4,
        "videoId": ""
      },
      {
        "id": "angular-L5",
        "courseId": "angular",
        "title": "الحلقة 5 - مقدمة لـ Angular وتجهيز بيئة العمل عبر Angular CLI وبنية مجلدات المشروع الأول",
        "duration": "11 دقائق",
        "order": 5,
        "videoId": ""
      },
      {
        "id": "angular-L6",
        "courseId": "angular",
        "title": "الحلقة 6 - مقدمة لـ Angular وتجهيز بيئة العمل عبر Angular CLI وبنية مجلدات المشروع الأول",
        "duration": "8 دقائق",
        "order": 6,
        "videoId": ""
      },
      {
        "id": "angular-L7",
        "courseId": "angular",
        "title": "الحلقة 7 - مقدمة لـ Angular وتجهيز بيئة العمل عبر Angular CLI وبنية مجلدات المشروع الأول",
        "duration": "8 دقائق",
        "order": 7,
        "videoId": ""
      },
      {
        "id": "angular-L8",
        "courseId": "angular",
        "title": "الحلقة 8 - مقدمة لـ Angular وتجهيز بيئة العمل عبر Angular CLI وبنية مجلدات المشروع الأول",
        "duration": "13 دقائق",
        "order": 8,
        "videoId": ""
      },
      {
        "id": "angular-L9",
        "courseId": "angular",
        "title": "الحلقة 9 - المكونات (Components) والتعشيش والربط النصي Data Binding وتمرير الخصائص",
        "duration": "13 دقائق",
        "order": 9,
        "videoId": ""
      },
      {
        "id": "angular-L10",
        "courseId": "angular",
        "title": "الحلقة 10 - المكونات (Components) والتعشيش والربط النصي Data Binding وتمرير الخصائص",
        "duration": "15 دقائق",
        "order": 10,
        "videoId": ""
      },
      {
        "id": "angular-L11",
        "courseId": "angular",
        "title": "الحلقة 11 - المكونات (Components) والتعشيش والربط النصي Data Binding وتمرير الخصائص",
        "duration": "13 دقائق",
        "order": 11,
        "videoId": ""
      },
      {
        "id": "angular-L12",
        "courseId": "angular",
        "title": "الحلقة 12 - المكونات (Components) والتعشيش والربط النصي Data Binding وتمرير الخصائص",
        "duration": "11 دقائق",
        "order": 12,
        "videoId": ""
      },
      {
        "id": "angular-L13",
        "courseId": "angular",
        "title": "الحلقة 13 - المكونات (Components) والتعشيش والربط النصي Data Binding وتمرير الخصائص",
        "duration": "8 دقائق",
        "order": 13,
        "videoId": ""
      },
      {
        "id": "angular-L14",
        "courseId": "angular",
        "title": "الحلقة 14 - المكونات (Components) والتعشيش والربط النصي Data Binding وتمرير الخصائص",
        "duration": "12 دقائق",
        "order": 14,
        "videoId": ""
      },
      {
        "id": "angular-L15",
        "courseId": "angular",
        "title": "الحلقة 15 - المكونات (Components) والتعشيش والربط النصي Data Binding وتمرير الخصائص",
        "duration": "14 دقائق",
        "order": 15,
        "videoId": ""
      },
      {
        "id": "angular-L16",
        "courseId": "angular",
        "title": "الحلقة 16 - المكونات (Components) والتعشيش والربط النصي Data Binding وتمرير الخصائص",
        "duration": "8 دقائق",
        "order": 16,
        "videoId": ""
      },
      {
        "id": "angular-L17",
        "courseId": "angular",
        "title": "الحلقة 17 - الموجهات المدمجة والمخصصة (Directives) والـ Pipes لتعديل النصوص وتنسيق البيانات",
        "duration": "10 دقائق",
        "order": 17,
        "videoId": ""
      },
      {
        "id": "angular-L18",
        "courseId": "angular",
        "title": "الحلقة 18 - الموجهات المدمجة والمخصصة (Directives) والـ Pipes لتعديل النصوص وتنسيق البيانات",
        "duration": "9 دقائق",
        "order": 18,
        "videoId": ""
      },
      {
        "id": "angular-L19",
        "courseId": "angular",
        "title": "الحلقة 19 - الموجهات المدمجة والمخصصة (Directives) والـ Pipes لتعديل النصوص وتنسيق البيانات",
        "duration": "13 دقائق",
        "order": 19,
        "videoId": ""
      },
      {
        "id": "angular-L20",
        "courseId": "angular",
        "title": "الحلقة 20 - الموجهات المدمجة والمخصصة (Directives) والـ Pipes لتعديل النصوص وتنسيق البيانات",
        "duration": "10 دقائق",
        "order": 20,
        "videoId": ""
      },
      {
        "id": "angular-L21",
        "courseId": "angular",
        "title": "الحلقة 21 - الموجهات المدمجة والمخصصة (Directives) والـ Pipes لتعديل النصوص وتنسيق البيانات",
        "duration": "13 دقائق",
        "order": 21,
        "videoId": ""
      },
      {
        "id": "angular-L22",
        "courseId": "angular",
        "title": "الحلقة 22 - الموجهات المدمجة والمخصصة (Directives) والـ Pipes لتعديل النصوص وتنسيق البيانات",
        "duration": "14 دقائق",
        "order": 22,
        "videoId": ""
      },
      {
        "id": "angular-L23",
        "courseId": "angular",
        "title": "الحلقة 23 - الموجهات المدمجة والمخصصة (Directives) والـ Pipes لتعديل النصوص وتنسيق البيانات",
        "duration": "14 دقائق",
        "order": 23,
        "videoId": ""
      },
      {
        "id": "angular-L24",
        "courseId": "angular",
        "title": "الحلقة 24 - الموجهات المدمجة والمخصصة (Directives) والـ Pipes لتعديل النصوص وتنسيق البيانات",
        "duration": "11 دقائق",
        "order": 24,
        "videoId": ""
      },
      {
        "id": "angular-L25",
        "courseId": "angular",
        "title": "الحلقة 25 - الموجهات المدمجة والمخصصة (Directives) والـ Pipes لتعديل النصوص وتنسيق البيانات",
        "duration": "11 دقائق",
        "order": 25,
        "videoId": ""
      },
      {
        "id": "angular-L26",
        "courseId": "angular",
        "title": "الحلقة 26 - الخدمات (Services) وحقن التبعية (Dependency Injection) وجلب البيانات بـ HTTP Client والـ Routing",
        "duration": "13 دقائق",
        "order": 26,
        "videoId": ""
      },
      {
        "id": "angular-L27",
        "courseId": "angular",
        "title": "الحلقة 27 - الخدمات (Services) وحقن التبعية (Dependency Injection) وجلب البيانات بـ HTTP Client والـ Routing",
        "duration": "14 دقائق",
        "order": 27,
        "videoId": ""
      },
      {
        "id": "angular-L28",
        "courseId": "angular",
        "title": "الحلقة 28 - الخدمات (Services) وحقن التبعية (Dependency Injection) وجلب البيانات بـ HTTP Client والـ Routing",
        "duration": "11 دقائق",
        "order": 28,
        "videoId": ""
      },
      {
        "id": "angular-L29",
        "courseId": "angular",
        "title": "الحلقة 29 - الخدمات (Services) وحقن التبعية (Dependency Injection) وجلب البيانات بـ HTTP Client والـ Routing",
        "duration": "9 دقائق",
        "order": 29,
        "videoId": ""
      },
      {
        "id": "angular-L30",
        "courseId": "angular",
        "title": "الحلقة 30 - الخدمات (Services) وحقن التبعية (Dependency Injection) وجلب البيانات بـ HTTP Client والـ Routing",
        "duration": "10 دقائق",
        "order": 30,
        "videoId": ""
      },
      {
        "id": "angular-L31",
        "courseId": "angular",
        "title": "الحلقة 31 - الخدمات (Services) وحقن التبعية (Dependency Injection) وجلب البيانات بـ HTTP Client والـ Routing",
        "duration": "15 دقائق",
        "order": 31,
        "videoId": ""
      },
      {
        "id": "angular-L32",
        "courseId": "angular",
        "title": "الحلقة 32 - الخدمات (Services) وحقن التبعية (Dependency Injection) وجلب البيانات بـ HTTP Client والـ Routing",
        "duration": "8 دقائق",
        "order": 32,
        "videoId": ""
      },
      {
        "id": "angular-L33",
        "courseId": "angular",
        "title": "الحلقة 33 - الخدمات (Services) وحقن التبعية (Dependency Injection) وجلب البيانات بـ HTTP Client والـ Routing",
        "duration": "15 دقائق",
        "order": 33,
        "videoId": ""
      },
      {
        "id": "angular-L34",
        "courseId": "angular",
        "title": "الحلقة 34 - الخدمات (Services) وحقن التبعية (Dependency Injection) وجلب البيانات بـ HTTP Client والـ Routing",
        "duration": "12 دقائق",
        "order": 34,
        "videoId": ""
      },
      {
        "id": "angular-L35",
        "courseId": "angular",
        "title": "الحلقة 35 - الخدمات (Services) وحقن التبعية (Dependency Injection) وجلب البيانات بـ HTTP Client والـ Routing",
        "duration": "12 دقائق",
        "order": 35,
        "videoId": ""
      }
    ]
  },
  {
    "id": "bootstrap5",
    "title": "كورس تصميم المواقع متجاوبة بـ Bootstrap 5",
    "description": "تعلّم إطار العمل الأشهر عالميًا لتصميم المواقع المتجاوبة وتصميم صفحات الويب الأنيقة بسرعة وكفاءة فائقة بفضل الكلاسات الجاهزة ونظام الـ Grid.",
    "category": "Front-End",
    "year": "2021",
    "duration": "6 ساعات",
    "playlistId": "PLDoPjvoNmBAz7_xZ69668Mh6NpyyP8w5B",
    "lessons": [
      {
        "id": "bootstrap5-L1",
        "courseId": "bootstrap5",
        "title": "الحلقة 1 - مقدمة عن البوتستراب وإعداد الملفات والتحميل ونظام المخططات",
        "duration": "11 دقائق",
        "order": 1,
        "videoId": ""
      },
      {
        "id": "bootstrap5-L2",
        "courseId": "bootstrap5",
        "title": "الحلقة 2 - مقدمة عن البوتستراب وإعداد الملفات والتحميل ونظام المخططات",
        "duration": "8 دقائق",
        "order": 2,
        "videoId": ""
      },
      {
        "id": "bootstrap5-L3",
        "courseId": "bootstrap5",
        "title": "الحلقة 3 - مقدمة عن البوتستراب وإعداد الملفات والتحميل ونظام المخططات",
        "duration": "10 دقائق",
        "order": 3,
        "videoId": ""
      },
      {
        "id": "bootstrap5-L4",
        "courseId": "bootstrap5",
        "title": "الحلقة 4 - مقدمة عن البوتستراب وإعداد الملفات والتحميل ونظام المخططات",
        "duration": "15 دقائق",
        "order": 4,
        "videoId": ""
      },
      {
        "id": "bootstrap5-L5",
        "courseId": "bootstrap5",
        "title": "الحلقة 5 - مقدمة عن البوتستراب وإعداد الملفات والتحميل ونظام المخططات",
        "duration": "8 دقائق",
        "order": 5,
        "videoId": ""
      },
      {
        "id": "bootstrap5-L6",
        "courseId": "bootstrap5",
        "title": "الحلقة 6 - نظام الـ Grid ونوافذ الرؤية والـ Breakpoints والـ Containers المتجاوبة",
        "duration": "12 دقائق",
        "order": 6,
        "videoId": ""
      },
      {
        "id": "bootstrap5-L7",
        "courseId": "bootstrap5",
        "title": "الحلقة 7 - نظام الـ Grid ونوافذ الرؤية والـ Breakpoints والـ Containers المتجاوبة",
        "duration": "12 دقائق",
        "order": 7,
        "videoId": ""
      },
      {
        "id": "bootstrap5-L8",
        "courseId": "bootstrap5",
        "title": "الحلقة 8 - نظام الـ Grid ونوافذ الرؤية والـ Breakpoints والـ Containers المتجاوبة",
        "duration": "9 دقائق",
        "order": 8,
        "videoId": ""
      },
      {
        "id": "bootstrap5-L9",
        "courseId": "bootstrap5",
        "title": "الحلقة 9 - نظام الـ Grid ونوافذ الرؤية والـ Breakpoints والـ Containers المتجاوبة",
        "duration": "9 دقائق",
        "order": 9,
        "videoId": ""
      },
      {
        "id": "bootstrap5-L10",
        "courseId": "bootstrap5",
        "title": "الحلقة 10 - نظام الـ Grid ونوافذ الرؤية والـ Breakpoints والـ Containers المتجاوبة",
        "duration": "14 دقائق",
        "order": 10,
        "videoId": ""
      },
      {
        "id": "bootstrap5-L11",
        "courseId": "bootstrap5",
        "title": "الحلقة 11 - نظام الـ Grid ونوافذ الرؤية والـ Breakpoints والـ Containers المتجاوبة",
        "duration": "9 دقائق",
        "order": 11,
        "videoId": ""
      },
      {
        "id": "bootstrap5-L12",
        "courseId": "bootstrap5",
        "title": "الحلقة 12 - المكونات الجاهزة (Cards, Buttons, Navbar, Carousel, Modals)",
        "duration": "10 دقائق",
        "order": 12,
        "videoId": ""
      },
      {
        "id": "bootstrap5-L13",
        "courseId": "bootstrap5",
        "title": "الحلقة 13 - المكونات الجاهزة (Cards, Buttons, Navbar, Carousel, Modals)",
        "duration": "10 دقائق",
        "order": 13,
        "videoId": ""
      },
      {
        "id": "bootstrap5-L14",
        "courseId": "bootstrap5",
        "title": "الحلقة 14 - المكونات الجاهزة (Cards, Buttons, Navbar, Carousel, Modals)",
        "duration": "11 دقائق",
        "order": 14,
        "videoId": ""
      },
      {
        "id": "bootstrap5-L15",
        "courseId": "bootstrap5",
        "title": "الحلقة 15 - المكونات الجاهزة (Cards, Buttons, Navbar, Carousel, Modals)",
        "duration": "14 دقائق",
        "order": 15,
        "videoId": ""
      },
      {
        "id": "bootstrap5-L16",
        "courseId": "bootstrap5",
        "title": "الحلقة 16 - المكونات الجاهزة (Cards, Buttons, Navbar, Carousel, Modals)",
        "duration": "10 دقائق",
        "order": 16,
        "videoId": ""
      },
      {
        "id": "bootstrap5-L17",
        "courseId": "bootstrap5",
        "title": "الحلقة 17 - المكونات الجاهزة (Cards, Buttons, Navbar, Carousel, Modals)",
        "duration": "10 دقائق",
        "order": 17,
        "videoId": ""
      },
      {
        "id": "bootstrap5-L18",
        "courseId": "bootstrap5",
        "title": "الحلقة 18 - تطبيق عملي: تصميم واجهة متكاملة لشركة باستخدام أدوات التنسيق والتجاوب",
        "duration": "13 دقائق",
        "order": 18,
        "videoId": ""
      },
      {
        "id": "bootstrap5-L19",
        "courseId": "bootstrap5",
        "title": "الحلقة 19 - تطبيق عملي: تصميم واجهة متكاملة لشركة باستخدام أدوات التنسيق والتجاوب",
        "duration": "8 دقائق",
        "order": 19,
        "videoId": ""
      },
      {
        "id": "bootstrap5-L20",
        "courseId": "bootstrap5",
        "title": "الحلقة 20 - تطبيق عملي: تصميم واجهة متكاملة لشركة باستخدام أدوات التنسيق والتجاوب",
        "duration": "10 دقائق",
        "order": 20,
        "videoId": ""
      },
      {
        "id": "bootstrap5-L21",
        "courseId": "bootstrap5",
        "title": "الحلقة 21 - تطبيق عملي: تصميم واجهة متكاملة لشركة باستخدام أدوات التنسيق والتجاوب",
        "duration": "10 دقائق",
        "order": 21,
        "videoId": ""
      },
      {
        "id": "bootstrap5-L22",
        "courseId": "bootstrap5",
        "title": "الحلقة 22 - تطبيق عملي: تصميم واجهة متكاملة لشركة باستخدام أدوات التنسيق والتجاوب",
        "duration": "13 دقائق",
        "order": 22,
        "videoId": ""
      },
      {
        "id": "bootstrap5-L23",
        "courseId": "bootstrap5",
        "title": "الحلقة 23 - تطبيق عملي: تصميم واجهة متكاملة لشركة باستخدام أدوات التنسيق والتجاوب",
        "duration": "12 دقائق",
        "order": 23,
        "videoId": ""
      }
    ]
  },
  {
    "id": "jquery",
    "title": "كورس مكتبة jQuery ومميزاتها الكاملة",
    "description": "تعلّم كيفية اختصار كتابة أكواد الجافا سكريبت وتصميم التفاعل وصناعة التأثيرات الحركية والتفاعل مع الـ API بنقرات وأكواد بسيطة ومختصرة للغاية.",
    "category": "Front-End",
    "year": "2021",
    "duration": "10 ساعات",
    "playlistId": "PLDoPjvoNmBAw-M69igE-mAtbCIsW0M_vX",
    "lessons": [
      {
        "id": "jquery-L1",
        "courseId": "jquery",
        "title": "الحلقة 1 - مقدمة عن الـ jQuery والمحددات (Selectors) والتهيئة لبدء الاستدعاء",
        "duration": "9 دقائق",
        "order": 1,
        "videoId": ""
      },
      {
        "id": "jquery-L2",
        "courseId": "jquery",
        "title": "الحلقة 2 - مقدمة عن الـ jQuery والمحددات (Selectors) والتهيئة لبدء الاستدعاء",
        "duration": "14 دقائق",
        "order": 2,
        "videoId": ""
      },
      {
        "id": "jquery-L3",
        "courseId": "jquery",
        "title": "الحلقة 3 - مقدمة عن الـ jQuery والمحددات (Selectors) والتهيئة لبدء الاستدعاء",
        "duration": "11 دقائق",
        "order": 3,
        "videoId": ""
      },
      {
        "id": "jquery-L4",
        "courseId": "jquery",
        "title": "الحلقة 4 - مقدمة عن الـ jQuery والمحددات (Selectors) والتهيئة لبدء الاستدعاء",
        "duration": "12 دقائق",
        "order": 4,
        "videoId": ""
      },
      {
        "id": "jquery-L5",
        "courseId": "jquery",
        "title": "الحلقة 5 - مقدمة عن الـ jQuery والمحددات (Selectors) والتهيئة لبدء الاستدعاء",
        "duration": "13 دقائق",
        "order": 5,
        "videoId": ""
      },
      {
        "id": "jquery-L6",
        "courseId": "jquery",
        "title": "الحلقة 6 - مقدمة عن الـ jQuery والمحددات (Selectors) والتهيئة لبدء الاستدعاء",
        "duration": "12 دقائق",
        "order": 6,
        "videoId": ""
      },
      {
        "id": "jquery-L7",
        "courseId": "jquery",
        "title": "الحلقة 7 - مقدمة عن الـ jQuery والمحددات (Selectors) والتهيئة لبدء الاستدعاء",
        "duration": "13 دقائق",
        "order": 7,
        "videoId": ""
      },
      {
        "id": "jquery-L8",
        "courseId": "jquery",
        "title": "الحلقة 8 - مقدمة عن الـ jQuery والمحددات (Selectors) والتهيئة لبدء الاستدعاء",
        "duration": "14 دقائق",
        "order": 8,
        "videoId": ""
      },
      {
        "id": "jquery-L9",
        "courseId": "jquery",
        "title": "الحلقة 9 - التأثيرات الحركية (Effects) مثل الإخفاء والإظهار والتحليق البصري",
        "duration": "12 دقائق",
        "order": 9,
        "videoId": ""
      },
      {
        "id": "jquery-L10",
        "courseId": "jquery",
        "title": "الحلقة 10 - التأثيرات الحركية (Effects) مثل الإخفاء والإظهار والتحليق البصري",
        "duration": "9 دقائق",
        "order": 10,
        "videoId": ""
      },
      {
        "id": "jquery-L11",
        "courseId": "jquery",
        "title": "الحلقة 11 - التأثيرات الحركية (Effects) مثل الإخفاء والإظهار والتحليق البصري",
        "duration": "11 دقائق",
        "order": 11,
        "videoId": ""
      },
      {
        "id": "jquery-L12",
        "courseId": "jquery",
        "title": "الحلقة 12 - التأثيرات الحركية (Effects) مثل الإخفاء والإظهار والتحليق البصري",
        "duration": "11 دقائق",
        "order": 12,
        "videoId": ""
      },
      {
        "id": "jquery-L13",
        "courseId": "jquery",
        "title": "الحلقة 13 - التأثيرات الحركية (Effects) مثل الإخفاء والإظهار والتحليق البصري",
        "duration": "8 دقائق",
        "order": 13,
        "videoId": ""
      },
      {
        "id": "jquery-L14",
        "courseId": "jquery",
        "title": "الحلقة 14 - التأثيرات الحركية (Effects) مثل الإخفاء والإظهار والتحليق البصري",
        "duration": "11 دقائق",
        "order": 14,
        "videoId": ""
      },
      {
        "id": "jquery-L15",
        "courseId": "jquery",
        "title": "الحلقة 15 - التأثيرات الحركية (Effects) مثل الإخفاء والإظهار والتحليق البصري",
        "duration": "12 دقائق",
        "order": 15,
        "videoId": ""
      },
      {
        "id": "jquery-L16",
        "courseId": "jquery",
        "title": "الحلقة 16 - التأثيرات الحركية (Effects) مثل الإخفاء والإظهار والتحليق البصري",
        "duration": "9 دقائق",
        "order": 16,
        "videoId": ""
      },
      {
        "id": "jquery-L17",
        "courseId": "jquery",
        "title": "الحلقة 17 - إدارة عناصر الـ DOM والتحكم بالنصوص والخصائص المدمجة وإدارتها",
        "duration": "8 دقائق",
        "order": 17,
        "videoId": ""
      },
      {
        "id": "jquery-L18",
        "courseId": "jquery",
        "title": "الحلقة 18 - إدارة عناصر الـ DOM والتحكم بالنصوص والخصائص المدمجة وإدارتها",
        "duration": "13 دقائق",
        "order": 18,
        "videoId": ""
      },
      {
        "id": "jquery-L19",
        "courseId": "jquery",
        "title": "الحلقة 19 - إدارة عناصر الـ DOM والتحكم بالنصوص والخصائص المدمجة وإدارتها",
        "duration": "11 دقائق",
        "order": 19,
        "videoId": ""
      },
      {
        "id": "jquery-L20",
        "courseId": "jquery",
        "title": "الحلقة 20 - إدارة عناصر الـ DOM والتحكم بالنصوص والخصائص المدمجة وإدارتها",
        "duration": "13 دقائق",
        "order": 20,
        "videoId": ""
      },
      {
        "id": "jquery-L21",
        "courseId": "jquery",
        "title": "الحلقة 21 - إدارة عناصر الـ DOM والتحكم بالنصوص والخصائص المدمجة وإدارتها",
        "duration": "14 دقائق",
        "order": 21,
        "videoId": ""
      },
      {
        "id": "jquery-L22",
        "courseId": "jquery",
        "title": "الحلقة 22 - إدارة عناصر الـ DOM والتحكم بالنصوص والخصائص المدمجة وإدارتها",
        "duration": "9 دقائق",
        "order": 22,
        "videoId": ""
      },
      {
        "id": "jquery-L23",
        "courseId": "jquery",
        "title": "الحلقة 23 - إدارة عناصر الـ DOM والتحكم بالنصوص والخصائص المدمجة وإدارتها",
        "duration": "12 دقائق",
        "order": 23,
        "videoId": ""
      },
      {
        "id": "jquery-L24",
        "courseId": "jquery",
        "title": "الحلقة 24 - إدارة عناصر الـ DOM والتحكم بالنصوص والخصائص المدمجة وإدارتها",
        "duration": "14 دقائق",
        "order": 24,
        "videoId": ""
      },
      {
        "id": "jquery-L25",
        "courseId": "jquery",
        "title": "الحلقة 25 - إدارة الأحداث (Events) والتعامل مع الفأرة ومدخلات لوحة المفاتيح والـ Forms",
        "duration": "10 دقائق",
        "order": 25,
        "videoId": ""
      },
      {
        "id": "jquery-L26",
        "courseId": "jquery",
        "title": "الحلقة 26 - إدارة الأحداث (Events) والتعامل مع الفأرة ومدخلات لوحة المفاتيح والـ Forms",
        "duration": "12 دقائق",
        "order": 26,
        "videoId": ""
      },
      {
        "id": "jquery-L27",
        "courseId": "jquery",
        "title": "الحلقة 27 - إدارة الأحداث (Events) والتعامل مع الفأرة ومدخلات لوحة المفاتيح والـ Forms",
        "duration": "11 دقائق",
        "order": 27,
        "videoId": ""
      },
      {
        "id": "jquery-L28",
        "courseId": "jquery",
        "title": "الحلقة 28 - إدارة الأحداث (Events) والتعامل مع الفأرة ومدخلات لوحة المفاتيح والـ Forms",
        "duration": "10 دقائق",
        "order": 28,
        "videoId": ""
      },
      {
        "id": "jquery-L29",
        "courseId": "jquery",
        "title": "الحلقة 29 - إدارة الأحداث (Events) والتعامل مع الفأرة ومدخلات لوحة المفاتيح والـ Forms",
        "duration": "13 دقائق",
        "order": 29,
        "videoId": ""
      },
      {
        "id": "jquery-L30",
        "courseId": "jquery",
        "title": "الحلقة 30 - إدارة الأحداث (Events) والتعامل مع الفأرة ومدخلات لوحة المفاتيح والـ Forms",
        "duration": "9 دقائق",
        "order": 30,
        "videoId": ""
      },
      {
        "id": "jquery-L31",
        "courseId": "jquery",
        "title": "الحلقة 31 - إدارة الأحداث (Events) والتعامل مع الفأرة ومدخلات لوحة المفاتيح والـ Forms",
        "duration": "9 دقائق",
        "order": 31,
        "videoId": ""
      },
      {
        "id": "jquery-L32",
        "courseId": "jquery",
        "title": "الحلقة 32 - إدارة الأحداث (Events) والتعامل مع الفأرة ومدخلات لوحة المفاتيح والـ Forms",
        "duration": "8 دقائق",
        "order": 32,
        "videoId": ""
      },
      {
        "id": "jquery-L33",
        "courseId": "jquery",
        "title": "الحلقة 33 - التعامل مع الـ AJAX وجلب محتوى الصفحات والمجالس الخارجية بسطر واحد",
        "duration": "9 دقائق",
        "order": 33,
        "videoId": ""
      },
      {
        "id": "jquery-L34",
        "courseId": "jquery",
        "title": "الحلقة 34 - التعامل مع الـ AJAX وجلب محتوى الصفحات والمجالس الخارجية بسطر واحد",
        "duration": "15 دقائق",
        "order": 34,
        "videoId": ""
      },
      {
        "id": "jquery-L35",
        "courseId": "jquery",
        "title": "الحلقة 35 - التعامل مع الـ AJAX وجلب محتوى الصفحات والمجالس الخارجية بسطر واحد",
        "duration": "13 دقائق",
        "order": 35,
        "videoId": ""
      },
      {
        "id": "jquery-L36",
        "courseId": "jquery",
        "title": "الحلقة 36 - التعامل مع الـ AJAX وجلب محتوى الصفحات والمجالس الخارجية بسطر واحد",
        "duration": "10 دقائق",
        "order": 36,
        "videoId": ""
      },
      {
        "id": "jquery-L37",
        "courseId": "jquery",
        "title": "الحلقة 37 - التعامل مع الـ AJAX وجلب محتوى الصفحات والمجالس الخارجية بسطر واحد",
        "duration": "9 دقائق",
        "order": 37,
        "videoId": ""
      },
      {
        "id": "jquery-L38",
        "courseId": "jquery",
        "title": "الحلقة 38 - التعامل مع الـ AJAX وجلب محتوى الصفحات والمجالس الخارجية بسطر واحد",
        "duration": "10 دقائق",
        "order": 38,
        "videoId": ""
      },
      {
        "id": "jquery-L39",
        "courseId": "jquery",
        "title": "الحلقة 39 - التعامل مع الـ AJAX وجلب محتوى الصفحات والمجالس الخارجية بسطر واحد",
        "duration": "13 دقائق",
        "order": 39,
        "videoId": ""
      },
      {
        "id": "jquery-L40",
        "courseId": "jquery",
        "title": "الحلقة 40 - التعامل مع الـ AJAX وجلب محتوى الصفحات والمجالس الخارجية بسطر واحد",
        "duration": "12 دقائق",
        "order": 40,
        "videoId": ""
      }
    ]
  },
  {
    "id": "html5-canvas",
    "title": "كورس الرسم والألعاب بـ HTML5 Canvas",
    "description": "ادخل عالم الرسوم والألعاب التفاعلية عبر متصفحات الويب باستخدام لغة الرسم HTML5 Canvas والتحريك المتكامل بالأكواد البرمجية.",
    "category": "Front-End",
    "year": "2021",
    "duration": "5 ساعات",
    "playlistId": "PLDoPjvoNmBAyVlI0Dcl77G0Lidm9bV0G",
    "lessons": [
      {
        "id": "html5-canvas-L1",
        "courseId": "html5-canvas",
        "title": "الحلقة 1 - مقدمة عن مساحة الرسم Canvas وبنية الإحداثيات ورسم الأشكال الأساسية والخطوط",
        "duration": "10 دقائق",
        "order": 1,
        "videoId": ""
      },
      {
        "id": "html5-canvas-L2",
        "courseId": "html5-canvas",
        "title": "الحلقة 2 - مقدمة عن مساحة الرسم Canvas وبنية الإحداثيات ورسم الأشكال الأساسية والخطوط",
        "duration": "14 دقائق",
        "order": 2,
        "videoId": ""
      },
      {
        "id": "html5-canvas-L3",
        "courseId": "html5-canvas",
        "title": "الحلقة 3 - مقدمة عن مساحة الرسم Canvas وبنية الإحداثيات ورسم الأشكال الأساسية والخطوط",
        "duration": "14 دقائق",
        "order": 3,
        "videoId": ""
      },
      {
        "id": "html5-canvas-L4",
        "courseId": "html5-canvas",
        "title": "الحلقة 4 - مقدمة عن مساحة الرسم Canvas وبنية الإحداثيات ورسم الأشكال الأساسية والخطوط",
        "duration": "15 دقائق",
        "order": 4,
        "videoId": ""
      },
      {
        "id": "html5-canvas-L5",
        "courseId": "html5-canvas",
        "title": "الحلقة 5 - مقدمة عن مساحة الرسم Canvas وبنية الإحداثيات ورسم الأشكال الأساسية والخطوط",
        "duration": "11 دقائق",
        "order": 5,
        "videoId": ""
      },
      {
        "id": "html5-canvas-L6",
        "courseId": "html5-canvas",
        "title": "الحلقة 6 - رسم المسارات والمنحنيات المعقدة والتحكم التام بالألوان والتدرجات والخلفيات",
        "duration": "14 دقائق",
        "order": 6,
        "videoId": ""
      },
      {
        "id": "html5-canvas-L7",
        "courseId": "html5-canvas",
        "title": "الحلقة 7 - رسم المسارات والمنحنيات المعقدة والتحكم التام بالألوان والتدرجات والخلفيات",
        "duration": "15 دقائق",
        "order": 7,
        "videoId": ""
      },
      {
        "id": "html5-canvas-L8",
        "courseId": "html5-canvas",
        "title": "الحلقة 8 - رسم المسارات والمنحنيات المعقدة والتحكم التام بالألوان والتدرجات والخلفيات",
        "duration": "13 دقائق",
        "order": 8,
        "videoId": ""
      },
      {
        "id": "html5-canvas-L9",
        "courseId": "html5-canvas",
        "title": "الحلقة 9 - رسم المسارات والمنحنيات المعقدة والتحكم التام بالألوان والتدرجات والخلفيات",
        "duration": "13 دقائق",
        "order": 9,
        "videoId": ""
      },
      {
        "id": "html5-canvas-L10",
        "courseId": "html5-canvas",
        "title": "الحلقة 10 - رسم المسارات والمنحنيات المعقدة والتحكم التام بالألوان والتدرجات والخلفيات",
        "duration": "9 دقائق",
        "order": 10,
        "videoId": ""
      },
      {
        "id": "html5-canvas-L11",
        "courseId": "html5-canvas",
        "title": "الحلقة 11 - رسم المسارات والمنحنيات المعقدة والتحكم التام بالألوان والتدرجات والخلفيات",
        "duration": "14 دقائق",
        "order": 11,
        "videoId": ""
      },
      {
        "id": "html5-canvas-L12",
        "courseId": "html5-canvas",
        "title": "الحلقة 12 - التحريك وتكرار الرسم وعمل تأثيرات متداخلة وصناعة ألعاب بسيطة ثنائية الأبعاد",
        "duration": "11 دقائق",
        "order": 12,
        "videoId": ""
      },
      {
        "id": "html5-canvas-L13",
        "courseId": "html5-canvas",
        "title": "الحلقة 13 - التحريك وتكرار الرسم وعمل تأثيرات متداخلة وصناعة ألعاب بسيطة ثنائية الأبعاد",
        "duration": "10 دقائق",
        "order": 13,
        "videoId": ""
      },
      {
        "id": "html5-canvas-L14",
        "courseId": "html5-canvas",
        "title": "الحلقة 14 - التحريك وتكرار الرسم وعمل تأثيرات متداخلة وصناعة ألعاب بسيطة ثنائية الأبعاد",
        "duration": "15 دقائق",
        "order": 14,
        "videoId": ""
      },
      {
        "id": "html5-canvas-L15",
        "courseId": "html5-canvas",
        "title": "الحلقة 15 - التحريك وتكرار الرسم وعمل تأثيرات متداخلة وصناعة ألعاب بسيطة ثنائية الأبعاد",
        "duration": "15 دقائق",
        "order": 15,
        "videoId": ""
      },
      {
        "id": "html5-canvas-L16",
        "courseId": "html5-canvas",
        "title": "الحلقة 16 - التحريك وتكرار الرسم وعمل تأثيرات متداخلة وصناعة ألعاب بسيطة ثنائية الأبعاد",
        "duration": "13 دقائق",
        "order": 16,
        "videoId": ""
      },
      {
        "id": "html5-canvas-L17",
        "courseId": "html5-canvas",
        "title": "الحلقة 17 - تصدير لوحة الرسم كصورة، وتحسين الأداء والتفاعل مع مدخلات المستخدم بالماوس",
        "duration": "9 دقائق",
        "order": 17,
        "videoId": ""
      },
      {
        "id": "html5-canvas-L18",
        "courseId": "html5-canvas",
        "title": "الحلقة 18 - تصدير لوحة الرسم كصورة، وتحسين الأداء والتفاعل مع مدخلات المستخدم بالماوس",
        "duration": "12 دقائق",
        "order": 18,
        "videoId": ""
      },
      {
        "id": "html5-canvas-L19",
        "courseId": "html5-canvas",
        "title": "الحلقة 19 - تصدير لوحة الرسم كصورة، وتحسين الأداء والتفاعل مع مدخلات المستخدم بالماوس",
        "duration": "15 دقائق",
        "order": 19,
        "videoId": ""
      },
      {
        "id": "html5-canvas-L20",
        "courseId": "html5-canvas",
        "title": "الحلقة 20 - تصدير لوحة الرسم كصورة، وتحسين الأداء والتفاعل مع مدخلات المستخدم بالماوس",
        "duration": "12 دقائق",
        "order": 20,
        "videoId": ""
      },
      {
        "id": "html5-canvas-L21",
        "courseId": "html5-canvas",
        "title": "الحلقة 21 - تصدير لوحة الرسم كصورة، وتحسين الأداء والتفاعل مع مدخلات المستخدم بالماوس",
        "duration": "13 دقائق",
        "order": 21,
        "videoId": ""
      }
    ]
  },
  {
    "id": "gulpjs",
    "title": "كورس أتمتة المهام البرمجية بـ Gulp.js",
    "description": "وفّر وقتك الثمين ودع Gulp يقوم بأتمتة جميع مهامك المتكررة كضغط الصور، تصغير حجم كود CSS و JS، ترجمة Sass إلى CSS وتحديث المتصفح تلقائيًا.",
    "category": "Developer Tools",
    "year": "2021",
    "duration": "4 ساعات",
    "playlistId": "PLDoPjvoNmBAxlVlI0Dcl77G0Lidm9bV0G",
    "lessons": [
      {
        "id": "gulpjs-L1",
        "courseId": "gulpjs",
        "title": "الحلقة 1 - مقدمة وأتمتة المهام وتثبيت NodeJS وضبط ملف gulpfile.js الأول",
        "duration": "14 دقائق",
        "order": 1,
        "videoId": ""
      },
      {
        "id": "gulpjs-L2",
        "courseId": "gulpjs",
        "title": "الحلقة 2 - مقدمة وأتمتة المهام وتثبيت NodeJS وضبط ملف gulpfile.js الأول",
        "duration": "9 دقائق",
        "order": 2,
        "videoId": ""
      },
      {
        "id": "gulpjs-L3",
        "courseId": "gulpjs",
        "title": "الحلقة 3 - مقدمة وأتمتة المهام وتثبيت NodeJS وضبط ملف gulpfile.js الأول",
        "duration": "12 دقائق",
        "order": 3,
        "videoId": ""
      },
      {
        "id": "gulpjs-L4",
        "courseId": "gulpjs",
        "title": "الحلقة 4 - مقدمة وأتمتة المهام وتثبيت NodeJS وضبط ملف gulpfile.js الأول",
        "duration": "12 دقائق",
        "order": 4,
        "videoId": ""
      },
      {
        "id": "gulpjs-L5",
        "courseId": "gulpjs",
        "title": "الحلقة 5 - مقدمة وأتمتة المهام وتثبيت NodeJS وضبط ملف gulpfile.js الأول",
        "duration": "10 دقائق",
        "order": 5,
        "videoId": ""
      },
      {
        "id": "gulpjs-L6",
        "courseId": "gulpjs",
        "title": "الحلقة 6 - أدوات ترجمة Sass وضغط وتعديل لغات التنسيق وتنسيق الأخطاء برمجياً",
        "duration": "12 دقائق",
        "order": 6,
        "videoId": ""
      },
      {
        "id": "gulpjs-L7",
        "courseId": "gulpjs",
        "title": "الحلقة 7 - أدوات ترجمة Sass وضغط وتعديل لغات التنسيق وتنسيق الأخطاء برمجياً",
        "duration": "8 دقائق",
        "order": 7,
        "videoId": ""
      },
      {
        "id": "gulpjs-L8",
        "courseId": "gulpjs",
        "title": "الحلقة 8 - أدوات ترجمة Sass وضغط وتعديل لغات التنسيق وتنسيق الأخطاء برمجياً",
        "duration": "8 دقائق",
        "order": 8,
        "videoId": ""
      },
      {
        "id": "gulpjs-L9",
        "courseId": "gulpjs",
        "title": "الحلقة 9 - أدوات ترجمة Sass وضغط وتعديل لغات التنسيق وتنسيق الأخطاء برمجياً",
        "duration": "10 دقائق",
        "order": 9,
        "videoId": ""
      },
      {
        "id": "gulpjs-L10",
        "courseId": "gulpjs",
        "title": "الحلقة 10 - أدوات ترجمة Sass وضغط وتعديل لغات التنسيق وتنسيق الأخطاء برمجياً",
        "duration": "8 دقائق",
        "order": 10,
        "videoId": ""
      },
      {
        "id": "gulpjs-L11",
        "courseId": "gulpjs",
        "title": "الحلقة 11 - تصفية وضغط الأكواد البرمجية JS والتعامل مع جودة الصور ونقل الملفات",
        "duration": "10 دقائق",
        "order": 11,
        "videoId": ""
      },
      {
        "id": "gulpjs-L12",
        "courseId": "gulpjs",
        "title": "الحلقة 12 - تصفية وضغط الأكواد البرمجية JS والتعامل مع جودة الصور ونقل الملفات",
        "duration": "13 دقائق",
        "order": 12,
        "videoId": ""
      },
      {
        "id": "gulpjs-L13",
        "courseId": "gulpjs",
        "title": "الحلقة 13 - تصفية وضغط الأكواد البرمجية JS والتعامل مع جودة الصور ونقل الملفات",
        "duration": "10 دقائق",
        "order": 13,
        "videoId": ""
      },
      {
        "id": "gulpjs-L14",
        "courseId": "gulpjs",
        "title": "الحلقة 14 - تصفية وضغط الأكواد البرمجية JS والتعامل مع جودة الصور ونقل الملفات",
        "duration": "13 دقائق",
        "order": 14,
        "videoId": ""
      },
      {
        "id": "gulpjs-L15",
        "courseId": "gulpjs",
        "title": "الحلقة 15 - تصفية وضغط الأكواد البرمجية JS والتعامل مع جودة الصور ونقل الملفات",
        "duration": "13 دقائق",
        "order": 15,
        "videoId": ""
      },
      {
        "id": "gulpjs-L16",
        "courseId": "gulpjs",
        "title": "الحلقة 16 - أتمتة المراقبة (Watch) لجميع الملفات والتحميل التلقائي الفوري للمتصفح",
        "duration": "11 دقائق",
        "order": 16,
        "videoId": ""
      },
      {
        "id": "gulpjs-L17",
        "courseId": "gulpjs",
        "title": "الحلقة 17 - أتمتة المراقبة (Watch) لجميع الملفات والتحميل التلقائي الفوري للمتصفح",
        "duration": "10 دقائق",
        "order": 17,
        "videoId": ""
      },
      {
        "id": "gulpjs-L18",
        "courseId": "gulpjs",
        "title": "الحلقة 18 - أتمتة المراقبة (Watch) لجميع الملفات والتحميل التلقائي الفوري للمتصفح",
        "duration": "10 دقائق",
        "order": 18,
        "videoId": ""
      },
      {
        "id": "gulpjs-L19",
        "courseId": "gulpjs",
        "title": "الحلقة 19 - أتمتة المراقبة (Watch) لجميع الملفات والتحميل التلقائي الفوري للمتصفح",
        "duration": "8 دقائق",
        "order": 19,
        "videoId": ""
      }
    ]
  },
  {
    "id": "design-patterns",
    "title": "مقدمة في أنماط التصميم البرمجية Design Patterns",
    "description": "ارتقِ بجودة كودك البرمجي وتعلّم الحلول القياسية والمجربة عالميًا لأكثر المشاكل البرمجية شيوعًا لتصميم برمجيات مرنة وقابلة للتوسيع.",
    "category": "General Programming",
    "year": "2022",
    "duration": "6 ساعات",
    "playlistId": "PLDoPjvoNmBAzZpxG_W8RL4fE88Xn_H-aZ",
    "lessons": [
      {
        "id": "design-patterns-L1",
        "courseId": "design-patterns",
        "title": "الحلقة 1 - مفهوم أنماط التصميم والفرق بينها وتصنيفاتها الأساسية (Creational, Structural)",
        "duration": "14 دقائق",
        "order": 1,
        "videoId": ""
      },
      {
        "id": "design-patterns-L2",
        "courseId": "design-patterns",
        "title": "الحلقة 2 - مفهوم أنماط التصميم والفرق بينها وتصنيفاتها الأساسية (Creational, Structural)",
        "duration": "13 دقائق",
        "order": 2,
        "videoId": ""
      },
      {
        "id": "design-patterns-L3",
        "courseId": "design-patterns",
        "title": "الحلقة 3 - مفهوم أنماط التصميم والفرق بينها وتصنيفاتها الأساسية (Creational, Structural)",
        "duration": "13 دقائق",
        "order": 3,
        "videoId": ""
      },
      {
        "id": "design-patterns-L4",
        "courseId": "design-patterns",
        "title": "الحلقة 4 - مفهوم أنماط التصميم والفرق بينها وتصنيفاتها الأساسية (Creational, Structural)",
        "duration": "12 دقائق",
        "order": 4,
        "videoId": ""
      },
      {
        "id": "design-patterns-L5",
        "courseId": "design-patterns",
        "title": "الحلقة 5 - شرح معمق لأنماط Singleton, Factory, Builder واستخدامها العملي في المشاريع",
        "duration": "8 دقائق",
        "order": 5,
        "videoId": ""
      },
      {
        "id": "design-patterns-L6",
        "courseId": "design-patterns",
        "title": "الحلقة 6 - شرح معمق لأنماط Singleton, Factory, Builder واستخدامها العملي في المشاريع",
        "duration": "8 دقائق",
        "order": 6,
        "videoId": ""
      },
      {
        "id": "design-patterns-L7",
        "courseId": "design-patterns",
        "title": "الحلقة 7 - شرح معمق لأنماط Singleton, Factory, Builder واستخدامها العملي في المشاريع",
        "duration": "12 دقائق",
        "order": 7,
        "videoId": ""
      },
      {
        "id": "design-patterns-L8",
        "courseId": "design-patterns",
        "title": "الحلقة 8 - شرح معمق لأنماط Singleton, Factory, Builder واستخدامها العملي في المشاريع",
        "duration": "9 دقائق",
        "order": 8,
        "videoId": ""
      },
      {
        "id": "design-patterns-L9",
        "courseId": "design-patterns",
        "title": "الحلقة 9 - شرح أنماط Observer, Strategy وتطبيقات عملية متطورة لتحسين تدفق البيانات",
        "duration": "9 دقائق",
        "order": 9,
        "videoId": ""
      },
      {
        "id": "design-patterns-L10",
        "courseId": "design-patterns",
        "title": "الحلقة 10 - شرح أنماط Observer, Strategy وتطبيقات عملية متطورة لتحسين تدفق البيانات",
        "duration": "14 دقائق",
        "order": 10,
        "videoId": ""
      },
      {
        "id": "design-patterns-L11",
        "courseId": "design-patterns",
        "title": "الحلقة 11 - شرح أنماط Observer, Strategy وتطبيقات عملية متطورة لتحسين تدفق البيانات",
        "duration": "15 دقائق",
        "order": 11,
        "videoId": ""
      },
      {
        "id": "design-patterns-L12",
        "courseId": "design-patterns",
        "title": "الحلقة 12 - شرح أنماط Observer, Strategy وتطبيقات عملية متطورة لتحسين تدفق البيانات",
        "duration": "9 دقائق",
        "order": 12,
        "videoId": ""
      }
    ]
  }
];

// Global App State
let currentUser = null;
let userProgress = {
    completedLessons: {},
    uploadedProjects: {},
    completedCourses: {}
};

// DOM Nodes Cache
const authSection = document.getElementById("auth-section");
const dashboardSection = document.getElementById("dashboard-section");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const authTitle = document.getElementById("auth-title");
const authDesc = document.getElementById("auth-desc");
const toggleAuthPrompt = document.getElementById("toggle-auth-prompt");
const toggleAuthBtn = document.getElementById("toggle-auth-btn");
const logoutBtn = document.getElementById("logout-btn");
const userDisplayName = document.getElementById("user-display-name");
const adminBadge = document.getElementById("admin-badge");

const searchInput = document.getElementById("course-search");
const coursesContainer = document.getElementById("courses-list-container");
const detailsPlaceholder = document.getElementById("course-details-placeholder");
const detailsContent = document.getElementById("course-details-content");

const activeCourseTitle = document.getElementById("active-course-title");
const activeCourseDesc = document.getElementById("active-course-desc");
const activeCourseYear = document.getElementById("active-course-year");
const activeCourseCategory = document.getElementById("active-course-category");
const lessonsContainer = document.getElementById("lessons-list-container");
const progressBar = document.getElementById("active-course-progressbar");
const progressPercentage = document.getElementById("active-course-percentage");
const progressFraction = document.getElementById("active-course-fraction");
const markCourseFinishedBtn = document.getElementById("mark-course-finished-btn");

// Upload Modal Nodes
const uploadModal = document.getElementById("upload-modal");
const uploadModalLessonTitle = document.getElementById("upload-modal-lesson-title");
const dropZone = document.getElementById("drop-zone");
const fileInput = document.getElementById("file-input");
const uploadProgressContainer = document.getElementById("upload-progress-bar-container");
const uploadFileName = document.getElementById("upload-file-name");
const uploadProgressFill = document.getElementById("upload-progress-fill");
const uploadPercentage = document.getElementById("upload-percentage");
const uploadWithoutProjectBtn = document.getElementById("upload-without-project-btn");
const submitProjectBtn = document.getElementById("submit-project-btn");
const closeUploadModal = document.getElementById("close-upload-modal");

// State parameters for active interaction
let selectedCourse = null;
let pendingLessonToUpload = null;
let currentSelectedFile = null;

// Quotes Dataset of Osama
const quotes = [
    "الرحلة طويلة بس ممتعة، وتأكد إن كل سطر كود بتكتبه بيقربك من حلمك بإذن الله.",
    "التطبيق العملي هو سر النجاح. لا تكتفِ بالمشاهدة السلبية يا بطل، افتح الـ Editor واكتب كود!",
    "طالما استعنت بالله وبدأت، فأنت بالفعل في منتصف الطريق. واصل ولا تتوقف.",
    "لا تخف من الـ Errors! المشاكل البرمجية هي المعلم الحقيقي الذي يصنع منك مهندساً محترفاً.",
    "يا حبايبنا، البرمجة محتاجة صبر واستمرارية، نصف ساعة يومياً أفضل من 10 ساعات متقطعة."
];

// Initialize standalone app
function init() {
    setupAuthListeners();
    checkExistingSession();
    setupCourseDashboard();
    setupUploadModalListeners();
    
    // Set random motivation quote
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    const quoteEl = document.getElementById("motivational-quote");
    if (quoteEl) quoteEl.textContent = `" ${randomQuote} "`;
}

// Session Check
function checkExistingSession() {
    const session = localStorage.getItem("oz_user_session");
    if (session) {
        currentUser = JSON.parse(session);
        loadUserProgress();
        showDashboard();
    } else {
        showAuthScreen();
    }
}

// Load Progress from localStorage
function loadUserProgress() {
    const saved = localStorage.getItem(`oz_progress_${currentUser.email}`);
    if (saved) {
        userProgress = JSON.parse(saved);
    } else {
        userProgress = {
            completedLessons: {},
            uploadedProjects: {},
            completedCourses: {}
        };
    }
}

// Save Progress to localStorage
function saveUserProgress() {
    if (currentUser) {
        localStorage.setItem(`oz_progress_${currentUser.email}`, JSON.stringify(userProgress));
        updateDashboardCounters();
        if (selectedCourse) {
            renderLessonsList(selectedCourse);
            updateCourseProgress(selectedCourse);
        }
    }
}

// Toggle Auth Screens
let isSignUpMode = false;
function setupAuthListeners() {
    toggleAuthBtn.addEventListener("click", () => {
        isSignUpMode = !isSignUpMode;
        if (isSignUpMode) {
            loginForm.classList.add("hidden");
            signupForm.classList.remove("hidden");
            authTitle.textContent = "إنشاء حساب جديد";
            authDesc.textContent = "املأ البيانات أدناه للانضمام إلينا";
            toggleAuthPrompt.innerHTML = `لديك حساب بالفعل؟ <button id="toggle-auth-btn-2" class="text-gold-400 font-bold hover:underline ml-1">تسجيل الدخول</button>`;
            document.getElementById("toggle-auth-btn-2").addEventListener("click", () => toggleAuthBtn.click());
        } else {
            loginForm.classList.remove("hidden");
            signupForm.classList.add("hidden");
            authTitle.textContent = "تسجيل الدخول إلى حسابك";
            authDesc.textContent = "ابدأ رحلتك البرمجية مع أسامة زيرو";
            toggleAuthPrompt.innerHTML = `ليس لديك حساب؟ <button id="toggle-auth-btn-3" class="text-gold-400 font-bold hover:underline ml-1">إنشاء حساب جديد</button>`;
            document.getElementById("toggle-auth-btn-3").addEventListener("click", () => toggleAuthBtn.click());
        }
    });

    // Login logic
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const ident = document.getElementById("login-identifier").value.trim().toLowerCase();
        
        // ADMIN Check
        if (ident === "alqhamza35@gmail.com" || ident === "01022317002" || ident === "admin") {
            currentUser = {
                name: "المهندس حمزة (مسؤول)",
                email: "alqhamza35@gmail.com",
                phone: "01022317002",
                isAdmin: true
            };
        } else {
            // Check if user exists in local accounts
            const localAccounts = JSON.parse(localStorage.getItem("oz_accounts") || "[]");
            const match = localAccounts.find(acc => acc.email.toLowerCase() === ident || acc.phone === ident || acc.name.toLowerCase() === ident);
            if (match) {
                currentUser = match;
            } else {
                // Temporary user creation so login works for anything during local testing
                currentUser = {
                    name: ident.split('@')[0],
                    email: ident.includes('@') ? ident : `${ident}@example.com`,
                    phone: "01000000000"
                };
            }
        }

        localStorage.setItem("oz_user_session", JSON.stringify(currentUser));
        loadUserProgress();
        showDashboard();
    });

    // Signup Logic
    signupForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("signup-name").value.trim();
        const email = document.getElementById("signup-email").value.trim().toLowerCase();
        const phone = document.getElementById("signup-phone").value.trim();
        
        const newAcc = { name, email, phone };
        
        // Save to local accounts
        const localAccounts = JSON.parse(localStorage.getItem("oz_accounts") || "[]");
        localAccounts.push(newAcc);
        localStorage.setItem("oz_accounts", JSON.stringify(localAccounts));

        currentUser = newAcc;
        localStorage.setItem("oz_user_session", JSON.stringify(currentUser));
        loadUserProgress();
        showDashboard();
    });

    // Logout
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("oz_user_session");
        currentUser = null;
        showAuthScreen();
    });
}

// Show/Hide Screens
function showAuthScreen() {
    authSection.classList.remove("hidden");
    dashboardSection.classList.add("hidden");
    logoutBtn.classList.add("hidden");
}

function showDashboard() {
    authSection.classList.add("hidden");
    dashboardSection.classList.remove("hidden");
    logoutBtn.classList.remove("hidden");

    userDisplayName.textContent = currentUser.name;
    if (currentUser.isAdmin) {
        adminBadge.classList.remove("hidden");
    } else {
        adminBadge.classList.add("hidden");
    }

    updateDashboardCounters();
    renderCoursesList();
}

// Update counters
function updateDashboardCounters() {
    const completedLessonsCount = Object.keys(userProgress.completedLessons).filter(key => userProgress.completedLessons[key] === true).length;
    const completedProjectsCount = Object.keys(userProgress.uploadedProjects).length;
    const completedCoursesCount = Object.keys(userProgress.completedCourses).filter(key => userProgress.completedCourses[key] === true).length;

    // Direct text updating
    document.getElementById("stat-lessons").textContent = completedLessonsCount;
    document.getElementById("stat-projects").textContent = completedProjectsCount;
    document.getElementById("stat-courses").textContent = completedCoursesCount;
}

// Render Courses Directory
function renderCoursesList(filterText = "") {
    coursesContainer.innerHTML = "";
    
    const filtered = elzeroCourses.filter(course => 
        course.title.toLowerCase().includes(filterText.toLowerCase()) || 
        course.description.toLowerCase().includes(filterText.toLowerCase())
    );

    if (filtered.length === 0) {
        coursesContainer.innerHTML = '<p class="text-xs text-gray-600 text-center py-4">لم يتم العثور على كورسات تطابق بحثك.</p>';
        return;
    }

    filtered.forEach(course => {
        // Calculate progress percentage for list
        const total = course.lessons.length;
        const completed = course.lessons.filter(l => userProgress.completedLessons[l.id]).length;
        const isCourseFinished = userProgress.completedCourses[course.id] || (total > 0 && completed === total);
        const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

        const card = document.createElement("div");
        card.className = `p-3.5 rounded-xl border transition-all cursor-pointer text-right relative ${
            selectedCourse && selectedCourse.id === course.id 
            ? "border-gold-500/40 bg-gold-500/5 shadow-md shadow-gold-500/5" 
            : "border-gray-900 bg-black/40 hover:bg-[#151519] hover:border-gold-500/10"
        }`;

        card.innerHTML = `
            <div class="flex justify-between items-start">
                <span class="text-[9px] font-bold px-2 py-0.5 rounded-full ${
                    course.year === '2022' ? 'bg-gold-500 text-black' : 'bg-gray-800 text-gray-400'
                }">إصدار ${course.year}</span>
                ${isCourseFinished ? '<span class="text-green-500 text-xs"><i class="fa-solid fa-circle-check"></i></span>' : ''}
            </div>
            <h4 class="text-xs font-bold text-white mt-1.5 truncate">${course.title}</h4>
            <div class="flex justify-between items-center text-[10px] text-gray-500 mt-2">
                <span>التقدم: ${percentage}%</span>
                <span>${completed} / ${total} حلقة</span>
            </div>
        `;

        card.addEventListener("click", () => {
            selectCourse(course);
        });

        coursesContainer.appendChild(card);
    });
}

// Select Active Course
function selectCourse(course) {
    selectedCourse = course;
    
    // Update courses list UI selection highlights
    renderCoursesList(searchInput.value);

    // Swap states
    detailsPlaceholder.classList.add("hidden");
    detailsContent.classList.remove("hidden");

    // Populate active details
    activeCourseTitle.textContent = course.title;
    activeCourseDesc.textContent = course.description;
    activeCourseYear.textContent = `إصدار ${course.year}`;
    activeCourseCategory.textContent = course.category;

    if (course.year === '2022') {
        activeCourseYear.className = "text-[9px] bg-gold-500 text-black font-extrabold px-2 py-0.5 rounded-full uppercase";
    } else {
        activeCourseYear.className = "text-[9px] bg-gray-800 text-gray-400 font-bold px-2 py-0.5 rounded-full uppercase";
    }

    renderLessonsList(course);
    updateCourseProgress(course);

    // Check if course already complete
    if (userProgress.completedCourses[course.id]) {
        markCourseFinishedBtn.textContent = "الكورس مكتمل بنجاح 🎉";
        markCourseFinishedBtn.className = "text-xs bg-green-500/20 text-green-400 border border-green-500/40 px-3 py-2 rounded-lg font-bold cursor-default";
    } else {
        markCourseFinishedBtn.textContent = "إكمال الكورس بدون مشاريع";
        markCourseFinishedBtn.className = "text-xs bg-green-950/40 text-green-400 border border-green-900/40 hover:bg-green-900/40 px-3 py-2 rounded-lg transition-all font-bold";
    }
}

// Render active course lessons list
function renderLessonsList(course) {
    lessonsContainer.innerHTML = "";

    course.lessons.forEach(lesson => {
        const isCompleted = userProgress.completedLessons[lesson.id] || false;
        const uploaded = userProgress.uploadedProjects[lesson.id];

        const item = document.createElement("div");
        item.className = `p-3 rounded-lg border transition-all flex items-center justify-between gap-3 ${
            isCompleted ? 'bg-black/20 border-green-950/40' : 'bg-black/50 border-gray-900'
        }`;

        item.innerHTML = `
            <div class="flex items-center gap-3">
                <input type="checkbox" id="chk-${lesson.id}" ${isCompleted ? 'checked' : ''} 
                       class="w-4 h-4 rounded border-gray-800 text-gold-500 focus:ring-gold-500/20 bg-black cursor-pointer">
                <div>
                    <h5 class="text-xs font-bold ${isCompleted ? 'text-gray-400 line-through' : 'text-gray-100'}">${lesson.title}</h5>
                    <div class="flex items-center gap-2 text-[10px] text-gray-500 mt-0.5">
                        <span><i class="fa-solid fa-clock text-gold-500/40"></i> ${lesson.duration}</span>
                        ${uploaded ? `<span class="text-gold-400"><i class="fa-solid fa-file-code"></i> المشروع: ${uploaded.fileName}</span>` : ''}
                    </div>
                </div>
            </div>

            <!-- Upload Assign panel -->
            <div class="flex items-center gap-2">
                ${uploaded 
                    ? `<button class="text-[10px] bg-gold-500/10 text-gold-400 border border-gold-500/20 px-2 py-1 rounded-md cursor-default">مكتمل بمشروع <i class="fa-solid fa-check"></i></button>`
                    : `<button id="btn-up-${lesson.id}" class="text-[10px] bg-gray-900 text-gray-400 border border-gray-800 hover:border-gold-500/30 hover:text-white px-2 py-1 rounded-md transition-colors">تسليم كود الدرس <i class="fa-solid fa-upload"></i></button>`
                }
            </div>
        `;

        // Checkbox listener
        item.querySelector(`#chk-${lesson.id}`).addEventListener("change", (e) => {
            toggleLessonCompleted(lesson.id, e.target.checked);
        });

        // Upload click
        const upBtn = item.querySelector(`#btn-up-${lesson.id}`);
        if (upBtn) {
            upBtn.addEventListener("click", () => {
                openUploadPanel(lesson);
            });
        }

        lessonsContainer.appendChild(item);
    });
}

// Toggle Completed Lesson state
function toggleLessonCompleted(lessonId, isChecked) {
    userProgress.completedLessons[lessonId] = isChecked;
    
    // Auto complete course if all lessons are complete
    if (selectedCourse) {
        const total = selectedCourse.lessons.length;
        const completed = selectedCourse.lessons.filter(l => userProgress.completedLessons[l.id]).length;
        if (total > 0 && completed === total) {
            userProgress.completedCourses[selectedCourse.id] = true;
        } else {
            userProgress.completedCourses[selectedCourse.id] = false;
        }
    }

    saveUserProgress();
}

// Update Active Course Progress Bars
function updateCourseProgress(course) {
    const total = course.lessons.length;
    const completed = course.lessons.filter(l => userProgress.completedLessons[l.id]).length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    progressBar.style.width = `${percentage}%`;
    progressPercentage.textContent = `${percentage}%`;
    progressFraction.textContent = `${completed} / ${total} حلقة`;
}

// Setup searching listener
searchInput.addEventListener("input", (e) => {
    renderCoursesList(e.target.value);
});

// Complete Course manual option (Mark as complete without projects)
markCourseFinishedBtn.addEventListener("click", () => {
    if (!selectedCourse) return;
    if (userProgress.completedCourses[selectedCourse.id]) return;

    // Mark all lessons as completed
    selectedCourse.lessons.forEach(lesson => {
        userProgress.completedLessons[lesson.id] = true;
    });

    userProgress.completedCourses[selectedCourse.id] = true;
    saveUserProgress();
    selectCourse(selectedCourse); // refresh button layout
});

// Drag & Drop Modal listeners
function setupUploadModalListeners() {
    closeUploadModal.addEventListener("click", () => {
        uploadModal.classList.add("hidden");
    });

    // Close on click outside
    uploadModal.addEventListener("click", (e) => {
        if (e.target === uploadModal) {
            uploadModal.classList.add("hidden");
        }
    });

    // Dropzone logic
    dropZone.addEventListener("click", () => {
        fileInput.click();
    });

    fileInput.addEventListener("change", (e) => {
        if (e.target.files.length > 0) {
            handleSelectedFile(e.target.files[0]);
        }
    });

    // Drag events
    dropZone.addEventListener("dragover", (e) => {
        e.preventDefault();
        dropZone.classList.add("border-gold-500", "bg-gold-500/5");
    });

    dropZone.addEventListener("dragleave", () => {
        dropZone.classList.remove("border-gold-500", "bg-gold-500/5");
    });

    dropZone.addEventListener("drop", (e) => {
        e.preventDefault();
        dropZone.classList.remove("border-gold-500", "bg-gold-500/5");
        if (e.dataTransfer.files.length > 0) {
            handleSelectedFile(e.dataTransfer.files[0]);
        }
    });

    // Submit project button click
    submitProjectBtn.addEventListener("click", () => {
        if (pendingLessonToUpload && currentSelectedFile) {
            simulateUploadProgress(() => {
                // Save progress
                userProgress.uploadedProjects[pendingLessonToUpload.id] = {
                    fileName: currentSelectedFile.name,
                    fileSize: (currentSelectedFile.size / 1024).toFixed(1) + " KB",
                    uploadedAt: new Date().toLocaleDateString("ar-EG")
                };
                
                // Also mark lesson completed
                userProgress.completedLessons[pendingLessonToUpload.id] = true;

                saveUserProgress();
                uploadModal.classList.add("hidden");
            });
        }
    });

    // Option to complete lesson without upload
    uploadWithoutProjectBtn.addEventListener("click", () => {
        if (pendingLessonToUpload) {
            userProgress.completedLessons[pendingLessonToUpload.id] = true;
            saveUserProgress();
            uploadModal.classList.add("hidden");
        }
    });
}

function openUploadPanel(lesson) {
    pendingLessonToUpload = lesson;
    currentSelectedFile = null;
    submitProjectBtn.disabled = true;

    uploadModalLessonTitle.textContent = lesson.title;
    uploadProgressContainer.classList.add("hidden");
    uploadModal.classList.remove("hidden");

    // Reset drop zone view
    dropZone.innerHTML = `
        <div class="w-12 h-12 rounded-full bg-gold-500/5 flex items-center justify-center text-gold-500 text-xl mb-3">
            <i class="fa-solid fa-file-code"></i>
        </div>
        <span class="text-xs font-bold text-gray-300">اسحب مشروعك البرمجي هنا</span>
        <span class="text-[10px] text-gray-500 mt-1">أو انقر لتصفح الملفات من جهازك</span>
    `;
}

function handleSelectedFile(file) {
    currentSelectedFile = file;
    submitProjectBtn.disabled = false;

    // Show selection in dropzone
    dropZone.innerHTML = `
        <div class="w-12 h-12 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center text-xl mb-3">
            <i class="fa-solid fa-file-circle-check"></i>
        </div>
        <span class="text-xs font-bold text-green-400">تم اختيار الملف بنجاح!</span>
        <span class="text-[11px] font-mono text-gray-300 mt-1">${file.name}</span>
        <span class="text-[9px] text-gray-500">الحجم: ${(file.size / 1024).toFixed(1)} KB</span>
    `;
}

function simulateUploadProgress(callback) {
    uploadProgressContainer.classList.remove("hidden");
    uploadFileName.textContent = currentSelectedFile.name;
    submitProjectBtn.disabled = true;
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += 10;
        uploadProgressFill.style.width = `${progress}%`;
        uploadPercentage.textContent = `${progress}%`;

        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(callback, 300);
        }
    }, 150);
}

// Start core app on load
window.addEventListener("DOMContentLoaded", init);
