# نظام تصميم كاروسيلات عفاف

- `render2.js`: يرسم الشرائح 1080×1350 بخط أميري والشعار الثابت.
  التشغيل: `NODE_PATH=$(npm root -g) node render2.js json/<file>.json <assetsDir> <outDir>`
  - assetsDir لازم يحتوي fonts/ و logo-crop.png و p-*.jpg
  - الأيقونات تُقرأ من `<assetsDir>/../icons/package/icons` (فك `lucide-static-0.400.0.tgz` في مجلد icons جنب assets)
- الستايلين: `bg: cream|black` (سادة) و `bg: photo` مع `img` و `fade: up|down`.
- `build_photo.py`: يولّد JSON كاروسيلات الصور ٤ و٦ و٨ و١٠.
- صور كانفا (media id):
  - p-phone MAHY2uHcVsw · p-desk MAHY2qzfEds · p-notebook MAHY2gslU9s · p-bags MAHY2r3DMZQ 
  - p-env MAHY2k_CWcE · p-office MAHY2tfagDg · p-planner MAHY2q7_pPw · p-travel MAHY2qsqwDY 
- كل الصور الثمان الحين في assets بدقة كاملة 1136×1408 (تنزل من كانفا بوضعها في تصميم مؤقت DAHY2wU4U4k وتصديره PNG).
- الدعوات بالتناوب: متابعة ← حفظ ومشاركة ← قرورتش GrowRich.
- الخط الأحمر الفاصل في ستايل الصورة: ملغي بطلب عفاف.

- تحديث: كل كاروسيل صور فيه ٥ صور أو أكثر، وكل صورة مرتين بالكثير (طلب عفاف). ملفات json هي المرجع الحالي، و build_photo.py قديم.
- صور إضافية في assets: gift card wardrobe jars plant career meeting overwork calendar receipts bankapp seawalk plane breakfast passport joyenv calm.
