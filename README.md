# إمبر: كهرباء العالم بالأرقام

**أسئلة يجيبها:** من أين جاءت الزيادة في التوليد؟ وماذا لو تغيّر خليط الطاقة؟
**Questions it answers:** Where did the generation growth come from, and what would a different mix do?

## Ember: the world's electricity in numbers

برنامج واحد، ملف واحد، يعمل بدون إنترنت: توليد الكهرباء وقدرتها وانبعاثاتها لكل دولة في بيانات إمبر، مع مئة وأربعة تحليلاً مرقّماً، ومحاكاة إلى الأمام وإلى الخلف، افتراضاتها كلها ظاهرة.

A single-file, offline app: electricity generation, capacity and emissions for every country in Ember's data, with one hundred and four numbered analyses and a simulation that runs forward and in reverse, with every assumption visible.

![الشاشة الرئيسية](shots/01-overview-ar.png)

---

## العربية

### ما هو

البرنامج بيحمّل نسخة محفوظة من ملف إمبر السنوي للكهرباء (CC BY 4.0) لسنة 2000 إلى 2025، ويغطي 209 دولة و15 تجميعاً منشوراً من إمبر (العالم، أفريقيا، الشرق الأوسط وشمال أفريقيا، الاتحاد الأوروبي، وغيرها). بيعرضها في ست شاشات: نظرة عامة، **ستون تحليلاً ومحاكاة**، سلاسل زمنية، مقارنة، محاكاة، ومصادر ومنهج.

كل رقم على الشاشة مكتوب تحته: اسم المؤشر، والسنة، والمنطقة، والناشر، وتاريخ لقطة البيانات. وكل رقم تقديري مكتوب عليه «تقدير» وبجانبه افتراضه ومعادلته. والسنة التي مفيش فيها رقم منشور مكتوب عليها «—» ومش بيتم استكمالها بأي طريقة.

**ملاحظة مهمة عن السنة الأخيرة:** سنة 2024 هي آخر سنة تغطيتها واسعة (194 دولة من 209). سنة 2025 موجودة في الملف لكن لها رقم لـ95 دولة فقط (45.5%)، فالبرنامج بيعرضها موسومة «تغطية جزئية» وبيستخدم 2024 سنة أساس لكل تحليل.

### كيف تشغّله

1. افتح `Ember.html` بدوسة مزدوجة. يفتح في أي متصفح حديث (Chrome أو Edge).
2. لا يحتاج إنترنت ولا تثبيت ولا سيرفر. كل البيانات والأكواد داخل نفس الملف (حوالي 1.9 ميجابايت).
3. اللغة: زرار «العربية / English» في الأعلى. والقائمة اللي جنبه بتحدد اللغة الافتراضية اللي البرنامج يفتح بيها المرة الجاية.

### الشاشات

| الشاشة | إيه اللي فيها |
|---|---|
| نظرة عامة | ثماني بطاقات لآخر رقم مقاس لمصر في 2024، رسم مزيج التوليد 2000–2024، رسم الحصة (أحفوري مقابل نظيف)، وجدول تغطية البيانات سنة بسنة |
| التحليلات | مئة وأربعة تحليلاً ومحاكاة مرقّمة من 1 إلى 104 في عشرة أقسام، كل واحد ينتهي بخلاصة مكتوبة |
| السلاسل الزمنية | مؤشر تختاره + أي عدد من المناطق (حتى 8)، رسم خطي بمقياس عادي أو لوغاريتمي، وجدول كل سنة بسنة |
| المقارنة | نفس المؤشر في نفس السنة عبر 12 دولة و4 تجميعات، أعمدة أفقية + جدول ترتيب كل الدول |
| المحاكاة | افتراضات نمو وحصة نظيفة وتقسيم وقود تختارها، ونتائج تقديرية + رسم مقاس/تقدير + جدول تقدير سنة بسنة + **حساب عكسي** من سقف انبعاثات أو طلب مستهدف إلى ما يتطلبه |
| المصادر والمنهج | الناشر، الترخيص، تاريخ السحب، بصمة الملف، تعريف كل مصطلح، المعادلات، حدود الاستخدام، وجدول التحقق |

كل شاشة وكل رسم وكل مجموعة أزرار تحكم معاها قسم **«شرح مبسط»** مقفول، يتفتح بدوسة: بيقول المؤشر بيقيس إيه بالظبط، ومثال من الحياة اليومية، والأرقام جاية منين (المؤشر والسنة والمنطقة والناشر وما ينقص)، وليه الرقم يهم. والنسخة الإنجليزية كاملة، مش ترجمة مختصرة.

![شرح مبسط مفتوح](shots/15-explain-ar.png)

### مئة وأربعة تحليلاً ومحاكاة

شاشة «التحليلات» فيها مئة وأربعة تحليل مرقّم، مقسومة عشرة أقسام: الستون الأولى زي ما هي، والأربعة والأربعون الجديدة بتقارن مصر بجيرانها وبالعالم، وبتدور على نقاط التحول في السلاسل، وبتفحص جودة البيانات نفسها، وبتشتغل بالعكس من هدف لرقم. كل تحليل بيحسب أرقامه من اللقطة المحفوظة جوه الملف وقت الفتح، وبينتهي بـ**خلاصة** مكتوبة بلغة واضحة. وكل رقم جوه التحليل مكتوب جنبه المؤشر وسنته، وكل تحليل معاه **معادلة** الحساب و**افتراضه** وقسم «شرح مبسط».

| القسم | التحليلات | إيه اللي بيعمله |
|---|---|---|
| مصر: الأساس | 1–10 | إجمالي التوليد، الطلب وصافي الواردات، أكبر مصدر، تغيّر الحصص، النمو عقداً بعقد، أسرع وأبطأ سنة، الذروة، زمن التضاعف، مقياس 2000 = 100، والمزيج كاملاً |
| الوقود الأحفوري والغاز | 11–20 | مسار الغاز والوقود السائل، الفحم (غير موجود لمصر)، نصيب الأحفوري من الزيادة، تفكيك الزيادة إلى حجم وحصة، المقارنة بالإقليم والعالم، ترتيب مصر، سنوات هبوط الحصة، وأعلى سنة، وصافي الواردات |
| الكهرباء المتجددة | 21–30 | المائية (كمية ثابتة وحصة هابطة)، الشمسية، الرياح، الرياح والشمسية معاً، أعلى حصة، النمو منذ 2015، مقارنة بالمغرب والإمارات والأردن وأفريقيا والعالم |
| الانبعاثات والكثافة | 31–40 | الانبعاثات والكثافة، الذروة، الانبعاثات مقابل التوليد، المقارنة بالإقليم، الترتيب، من يصنع الانبعاثات، سيناريو نقل نقاط من الغاز، تفكيك التغيّر، والارتباط |
| القدرة مقابل التوليد | 41–50 | القدرة الكلية، حصة الأحفوري منها، الاستفادة الضمنية (كل القدرة، الغاز، الشمسية والرياح، المائية)، القدرة المضافة منذ 2015، الغاز قدرة مقابل توليد، أكبر إضافة سنوية، وفجوة الشمسية |
| المقارنة والعالم والبيانات والمحاكاة | 51–60 | مصر مقابل ست دول، ترتيب الحصة النظيفة، نسبة مصر من أفريقيا، الخليج، الحصة العالمية، تغطية البيانات، فراغات السلاسل، ومحاكاة 2030 وحساسيتها |
| مصر بين الجيران والعالم | 61–71 | حصة مصر من العالم وأفريقيا والمنطقة، ترتيبها في الحجم والنظافة والكثافة، الفارق عن متوسط العالم بالحصة والتيراواط ساعة، مقابل خمس دول قريبة، حصتها من النظيف الأفريقي ومن انبعاثات المنطقة، وموقعها بين الدول الأكبر منها |
| نقاط التحول والانكسارات | 72–82 | قاع الحصة النظيفة وتعافيها، قمة حصة الغاز وانحرافها، قمة الكثافة وما يعنيه هبوطها، مسار الانبعاثات وذروتها، سنوات هبوط التوليد، قفزة الشمسية، رقم الرياح الجزئي، القدرة مقابل التوليد، نمو النظيف عقداً بعقد، تقلّب الحصة، وأطول سلسلة هبوط |
| جودة البيانات والتغطية | 83–93 | لماذا تبدو 2025 أصغر (تغطية لا توليد)، خلايا مصر الفارغة، حصص لا تجمع إلى 100%، قدرة بلا توليد وتوليد بلا قدرة، مجموع الدول مقابل رقم العالم، متطابقة التوليد والواردات والطلب، الانبعاثات مقابل الكثافة × التوليد، الصفر المنشور مقابل الفراغ، الدول التي خرجت من القائمة، والقيم المستحيلة |
| أهداف وحساب عكسي | 94–104 | متى تبلغ الحصة الهدف بالمعدلات المقاسة، المعدل المطلوب لسنة محددة، الإضافة السنوية المطلوبة، قدرة الشمسية لحصة مستهدفة، انبعاثات سنة الهدف، معدل الطلب لرقم مستهدف، حساسية كل خمس نقاط، الحصة المطلوبة لسقف انبعاثات، تقاطع الرياح والشمسية مع المائية، سقف الغاز، ومضاعفة النظيف |

**الأربعة والأربعون الجديدة مش تكرار.** كل واحد فيهم بيقارن مصر بغيرها، أو بيدوّر على نقطة تحوّل في السلسلة، أو بيفحص الملف نفسه، أو بيحسب بالعكس من هدف. أهم اللي طلع منها:

- مصر ولّدت 24.4% من كهرباء أفريقيا في 2024 مقابل 16.6% في 2000، لكن حصتها من النظيف الأفريقي نزلت من 15.8% إلى 11.0%.
- الحصة النظيفة في مصر 12.0% في 2024، وهي المرتبة 157 من 194 دولة، ووسيط الدول 37.5% والعالم 40.7%.
- من 22 دولة بتولّد أكثر من مصر، 20 أنظف منها واتنين بس أقل نظافة.
- قفزة الشمسية حصلت في سنة واحدة: من 1.8 إلى 5.5 تيراواط ساعة بين 2019 و2020 (+214%)، وبعدها 5.6% في السنة.
- الاستفادة الضمنية من القدرة نزلت من 61.3% إلى 43.8% بين 2015 و2024، لأن القدرة نمت 6.9% سنوياً والتوليد 3.0%.
- حساب عكسي: حصة نظيفة 30% في 2030 تحتاج نمو النظيف 19.8% سنوياً، أي إضافة 9.3 تيراواط ساعة كل سنة، مقابل 1.9 مقاسة بين 2017 و2024.

**ومشاكل حقيقية في الملف نفسه كشفتها التحليلات** (والبرنامج بيعرضها كما هي وما بيصلّحهاش):

- ثلاث دول حصصها ما بتجمعش على 100% في 2024: مونتسيرات 104.11%، كيريباتي 99.16%، ناورو 99.26%.
- 30 حالة قدرة منشورة بلا توليد منشور في 2024، منها كتلة مصر الحيوية: 0.13 جيجاواط وصفر توليد في 26 سنة كلها.
- 49 حالة توليد منشور بلا قدرة منشورة في 2024، منها 32 قدرتها مش منشورة أصلاً.
- مجموع الدول 31,008.6 تيراواط ساعة مقابل رقم عالم منشور 31,120.8، أي فرق 0.36%.
- تغطية 2024 نزلت 14 دولة عن 2023، وتوليدها في 2023 كان 9.5 تيراواط ساعة بس، فانخفاض التغطية مش تفسير لأي تغيّر كبير في المجاميع.

![التحليلات](shots/05-analyses-ar.png)

![تحليل بجدول](shots/06-analysis-table-ar.png)

![قسم جديد: مصر بين الجيران والعالم](shots/01-overview-ar.png)

![تحليل من قسم جودة البيانات](shots/03-mix-ar.png)

**قواعد ثابتة في المئة والأربعة كلهم:**

- كل رقم جوه أي تحليل مكتوب جنبه المؤشر والسنة، والخلاصة بتعيد ذكر المؤشر والسنة.
- مفيش استنتاج سبب من ارتباط. التحليل 40 بيحسب معامل ارتباط الرتب بين التوليد والانبعاثات، وبيقول صريح إنه وصف تزامن وليس سبباً.
- لو البيانات مش كافية، التحليل بيقول كده وما بيستنتجش.
- كل رقم تقديري موسوم «تقدير» ومكتوب جنبه افتراضه ومعادلته. التحليلات 38 و58 و59 و60 و94–104 حسابات «لو» أو حسابات عكسية من أرقام مقاسة، ومكتوب فيها كده.
- سنة 2025 (تغطية جزئية) لا تُستخدم لتحديد ذروة أو اتجاه؛ الذروات والاتجاهات محسوبة حتى 2024، و2025 معروضة في الجداول والرسوم وموسومة.

### المؤشرات التي يستخدمها البرنامج

| المؤشر عند إمبر | الوحدة | لماذا |
|---|---|---|
| Total generation | تيراواط ساعة | الأساس الذي تُحسب عليه كل الحصص |
| Demand | تيراواط ساعة | التوليد + صافي الواردات |
| Net imports | تيراواط ساعة | يقول هل البلد يشتري كهرباء أم يبيعها |
| Fossil / Gas / Coal / Other fossil | تيراواط ساعة | مصدر الانبعاثات الأساسي |
| Clean / Renewables / Hydro / Solar / Wind / Bioenergy / Nuclear | تيراواط ساعة | التحول في المزيج |
| Share of generation | % | الحصة من التوليد لا من الاستهلاك |
| Capacity | جيجاواط | القدرة المركّبة، لا التوليد |
| Emissions | مليون طن CO₂e | بدورة حياة كاملة حسب إمبر |
| Emissions intensity | جم CO₂e/كيلوواط ساعة | نظافة المزيج بغض النظر عن حجمه |

### كيف تحققنا من الأرقام

سكربت مستقل (`build/verify.py`) قرأ ملف CSV الخام مرة أخرى بمسار برمجي مختلف عن السكربت الذي بنى اللقطة، وحسب 59 قيمة من جديد، ثم فتح البرنامج في متصفح بلا واجهة وقرأ الرقم المعروض فعلاً على الشاشة وقارنه. النتيجة: **59 من 59 مطابقة**. الفروق المسموحة هي تقريب العرض فقط (البرنامج يعرض الحصة بخانة عشرية واحدة، والكثافة بلا كسور).

عينة من الجدول (الجدول كامل داخل البرنامج في شاشة «المصادر والمنهج»، وفي `data/verify.json`):

| المؤشر | المنطقة | السنة | من الملف الخام | في البرنامج |
|---|---|---|---|---|
| Total generation | مصر | 2000 | 73.319 | 73.319 |
| Total generation | مصر | 2024 | 237.625 | 237.625 |
| Total generation | مصر | 2025 (جزئية) | 241.613 | 241.613 |
| Demand | مصر | 2024 | 236.225 | 236.225 |
| Gas (share) | مصر | 2024 | 77.911 | 77.911 |
| Fossil (share) | مصر | 2024 | 88.004 | 88.004 |
| Clean (share) | مصر | 2024 | 11.996 | 11.996 |
| Wind and solar (share) | مصر | 2024 | 5.491 | 5.491 |
| Emissions | مصر | 2024 | 135.456 | 135.456 |
| Emissions intensity | مصر | 2024 | 570.041 | 570.041 |
| Capacity | مصر | 2024 | 61.93 | 61.93 |
| Clean (share) | الإمارات | 2024 | 30.311 | 30.311 |
| Total generation | العالم | 2024 | 31,120.779 | 31,120.779 |

وكل قيمة في الجدول أعلاه ظهرت في الجدول السنوي داخل البرنامج بنفس الصيغة المعروضة (مثلاً 77.9% للغاز)، وتم التأكد من النص المعروض نفسه لا من الرقم المخزّن فقط.

### ما وجدناه في البيانات ويستحق الانتباه

- **مصر: الغاز هو الحكاية.** إجمالي التوليد ارتفع من 73.3 تيراواط ساعة في 2000 إلى 237.6 في 2024 (5.0% سنوياً)، وجاء 91.3% من هذه الزيادة من الوقود الأحفوري. حصة الغاز وحدها ارتفعت من 57.5% إلى 77.9%.
- **المائية لم تنقص، بل الحصة هي التي هبطت.** التوليد المائي 14.2 → 15.5 تيراواط ساعة، لكن حصته 19.3% → 6.5% لأن الشبكة كبرت أسرع.
- **الشمسية والرياح موجودتان لكن صغيرتان.** 13.0 تيراواط ساعة في 2024 (5.5% من التوليد)، بارتفاع من 1.9 في 2015.
- **الكثافة لم تتحسن.** 525.6 جم/كيلوواط ساعة في 2000 → 570.0 في 2024، أي أن كل كيلوواط ساعة في 2024 ليس أنظف مما كان في 2000.
- **الفحم صفر منشور، والنووي غير موجود بعد** في بيانات إمبر لمصر حتى 2025.
- **الاستفادة الضمنية من القدرة هبطت** من 63.7% في 2000 إلى 43.8% في 2024، أي أن كل جيجاواط مركّب يعمل ساعات أقل.

### حدود لازم تعرفها

- أحدث سنة (2025) تغطيتها جزئية: 95 دولة من 209. لذلك سنة الأساس 2024.
- إمبر تقول في منهجيتها إن أحدث سنة تُقدَّر غالباً من بيانات شهرية، وإن أرقام المناطق والعالم للدول غير المنشورة تُقدَّر باتجاهات تاريخية. هذه تقديرات إمبر، لا تقديرات هذا البرنامج.
- الحصة تُحسب على أساس التوليد لا الاستهلاك.
- الانبعاثات بدورة حياة كاملة وبمعاملات من دراسات مختلفة؛ إمبر نفسها تقول إنها قد تكون محافظة وإن الغموض حول الميثان كبير. الأرقام للمقارنة الاتجاهية.
- الكتلة الحيوية محسوبة «متجددة» حسب تعريف إمبر، مع تحفظ إمبر على أثرها المناخي.
- القدرة المنشورة لآخر السنة، والاستفادة المحسوبة منها تقريبية وليست معدل تشغيل فعلي. إمبر تنبه أن تقسيم قدرة الغاز والوقود السائل في مصر قد يكون غير دقيق بسبب المحطات المشتركة.
- الصفر يعني «لا توليد»، والفراغ يعني «لا رقم منشور». البرنامج لا يستكمل أي فراغ ولا يستنتج صفراً من فراغ.
- البرنامج لا يقول سبب أي تغيّر. يصف ما حدث بالأرقام ويسكت عن السبب.

![المقارنة](shots/09-compare-ar.png)

![المحاكاة](shots/11-simulate-ar.png)

![الحساب العكسي في شاشة المحاكاة](shots/04-coverage-ar.png)

### بنية الملفات

```
Ember.html                        البرنامج كاملاً (بيانات + كود + ستايل، ملف واحد)
README.md                         هذا الملف
LOG.md                            سجل العمل بالتفاصيل والقرارات
CODE-GUIDE.md                     شرح بنية الكود وكيف تعدّله أو تضيف تحليلاً
Ember-source.zip                  الحزمة الكاملة (نفس ما سبق + المصدر والبيانات الخام)
shots/                            صور حقيقية من تشغيل البرنامج
data/snapshot.json                اللقطة المحفوظة داخل البرنامج
data/verify.json                  نتائج التحقق (59 قيمة)
data/release_generation_yearly_global.csv   ملف إمبر الخام كما سُحب
data/ember_electricity_data_methodology.pdf منهجية إمبر كما نشرتها
build/fetch.sh                    أمر السحب مع الرابط والبصمة
build/snapshot.py                 بناء اللقطة من الملف الخام
build/gen_app.py                  تجميع الملف الواحد
build/verify.py                   التحقق المستقل (59 قيمة: جدول السلاسل + تحليلات + حسابات مشتقة)
build/read_app.js                 قراءة ما يعرضه البرنامج فعلاً (متصفح بلا واجهة)
build/selftest.js                 اختبار كامل: كل شاشة وكل زر وكل تحليل بالعربي والإنجليزي
build/shots.js                    أخذ صور حقيقية من البرنامج
src/                              الكود مفصولاً: names, core, charts, ana_a..ana_j, screens
```

### كيف تبني من جديد

```bash
bash build/fetch.sh          # ينزّل ملف إمبر ويتحقق من بصمته
python3 build/snapshot.py    # يبني data/snapshot.json من الملف الخام
python3 build/gen_app.py     # يجمّع Ember.html
python3 build/verify.py      # يعيد التحقق ويحدّث data/verify.json
python3 build/gen_app.py     # يضمّن جدول التحقق في البرنامج
```

---

## English

### What it is

The app carries a saved snapshot of Ember's Yearly Electricity Data (CC BY 4.0) for 2000 to 2025, covering 209 countries and 15 published Ember aggregates (World, Africa, MENA, EU and others). It shows them on six screens: overview, **sixty analyses and simulations**, time series, comparison, simulation, and sources and method.

Every figure on screen names its indicator, year, area, publisher and snapshot date underneath it. Every projected figure is marked as a projection with its assumption and formula beside it. A year the source did not publish shows "—" and is never filled in.

**About the last year:** 2024 is the latest broadly covered year (194 of 209 countries). 2025 is in the file but has a figure for only 95 countries (45.5%), so the app shows it marked "partial coverage" and uses 2024 as the base year for every analysis.

### How to run it

1. Double-click `Ember.html`. It opens in any modern browser (Chrome or Edge).
2. No internet, no install, no server. All data and code are inside the one file (about 1.9 MB).
3. Language: the "العربية / English" toggle at the top. The list beside it sets the default language the app opens with next time.

### Screens

| Screen | What it holds |
|---|---|
| Overview | Eight cards for Egypt's latest measured year, a 2000–2024 generation mix chart, a fossil-against-clean share chart, and a year-by-year data coverage table |
| Analyses | One hundred and four numbered analyses and simulations, 1 to 104, in ten sections, each ending in a written conclusion |
| Time series | Pick an indicator and up to eight areas, a line chart on a normal or log scale, and a table of every year |
| Comparison | The same indicator in the same year across 12 countries and 4 aggregates, horizontal bars plus a full country ranking |
| Simulation | Growth, clean share and fuel split you choose, projected results, a measured/projected chart, a year-by-year projection table, and a **reverse calculation** from an emissions ceiling or a demand target back to what it takes |
| Sources and method | Publisher, licence, retrieval date, file fingerprint, term definitions, formulas, limits, and the verification table |

Every screen, chart and control group has a collapsed **"Plain explanation"** block that opens on a click: what it measures, an everyday analogy, where the numbers come from (indicator, year, area, publisher, what is missing), and why it matters. The Arabic version is written in full, not abridged.

### The one hundred and four analyses

The analyses screen holds one hundred and four numbered analyses in ten sections: the original sixty unchanged, plus forty-four that compare Egypt with its neighbours and the world, hunt for turning points in the series, audit the data file itself, and run backwards from a target to what it would take. Each computes its figures from the embedded snapshot when the screen opens and ends in a written **conclusion**. Every figure names its indicator and year, and every analysis carries its **formula**, its **assumption** and a plain explanation.

| Section | Analyses | What it covers |
|---|---|---|
| Egypt: the foundation | 1–10 | Total generation, demand and net imports, the largest source, share shifts, decade-by-decade growth, fastest and slowest year, the peak, doubling time, an index at 2000 = 100, and the whole mix |
| Fossil fuels and gas | 11–20 | Gas and oil paths, coal (absent for Egypt), fossil's share of the increase, splitting the increase into size and share, region and world comparison, Egypt's rank, years the share fell, the peak year, and net imports |
| Renewable electricity | 21–30 | Hydro (flat quantity, falling share), solar, wind, wind and solar together, the highest share, growth since 2015, and comparisons with Morocco, the UAE, Jordan, Africa and the world |
| Emissions and intensity | 31–40 | Emissions and intensity, the peak, emissions against generation, the regional comparison, the rank, what makes the emissions, a scenario moving points off gas, a decomposition, and correlation |
| Capacity against generation | 41–50 | Total capacity, its fossil share, implied utilisation (whole fleet, gas, solar and wind, hydro), capacity added since 2015, gas capacity against gas generation, the largest annual addition, and the solar gap |
| Comparison, the world, the data, simulation | 51–60 | Egypt against six countries, clean share ranking, Egypt's share of Africa, the Gulf, the world share, data coverage, series gaps, and a 2030 simulation with its sensitivity |
| Egypt among neighbours and the world | 61–71 | Egypt's share of the world, Africa and the region, its rank by size, cleanliness and intensity, the gap to the world average in points and in terawatt-hours, five nearby countries, its share of Africa's clean output and of regional emissions, and where it sits among the countries larger than it |
| Turning points and breaks | 72–82 | The clean-share trough and recovery, the peak in gas's share and the drift after it, the intensity peak and what its fall is worth, the emissions path and its peak, years generation fell, the solar step, the partial wind figure, capacity against generation, clean growth period by period, volatility, and the longest falling run |
| Data quality and coverage | 83–93 | Why 2025 looks smaller (coverage, not output), Egypt's blank cells, shares that do not add to 100%, capacity without generation and generation without capacity, the sum of countries against the world figure, the generation + imports = demand identity, emissions against intensity × generation, published zero against blank, the countries that dropped out of the list, and impossible values |
| Targets and reverse calculation | 94–104 | When the target is reached at the measured rates, the growth needed by a given year, the annual addition required, solar capacity for a target share, emissions in the target year, the demand growth for a chosen figure, the sensitivity of each five points, the share a ceiling requires, wind and solar crossing hydro, the gas ceiling, and doubling clean output |

**The forty-four new analyses are not restatements.** Each one compares Egypt with somewhere else, hunts for a turning point in a series, audits the file itself, or runs a calculation backwards from a target. What they found:

- Egypt generated 24.4% of Africa's electricity in 2024 against 16.6% in 2000, but its share of Africa's clean output fell from 15.8% to 11.0%.
- Egypt's clean share is 12.0% in 2024, rank 157 of 194 countries, against a country median of 37.5% and 40.7% for the world.
- Of the 22 countries that out-generate Egypt, 20 have a cleaner mix and only two a dirtier one.
- The solar step happened in a single year: 1.8 to 5.5 TWh between 2019 and 2020 (+214%), then 5.6% a year.
- Implied utilisation of installed capacity fell from 61.3% to 43.8% between 2015 and 2024, because capacity grew 6.9% a year and generation 3.0%.
- Reverse calculation: a 30% clean share in 2030 needs clean output to grow 19.8% a year, an addition of 9.3 TWh every year, against 1.9 TWh measured between 2017 and 2024.

**Real problems in the published file that the analyses expose** (the app shows them as published and does not repair them):

- Three countries' source shares do not add to 100% in 2024: Montserrat 104.11%, Kiribati 99.16%, Nauru 99.26%.
- 30 cases of published capacity with no published generation in 2024, including Egypt's bioenergy: 0.13 GW and zero output in all 26 years.
- 49 cases of published generation with no published capacity in 2024, 32 of them with no capacity figure at all.
- The sum of countries is 31,008.6 TWh against a published world figure of 31,120.8, a 0.36% gap.
- 2024 coverage is 14 countries below 2023, and those countries generated 9.5 TWh in 2023, so the coverage drop explains no large change in any total.

**Rules held across all one hundred and four:**

- Every figure names its indicator and year, and every conclusion repeats the indicator and year.
- No cause is inferred from co-movement. Analysis 40 computes a rank correlation between generation and emissions and says plainly that it describes synchrony, not cause.
- Where the data cannot carry a conclusion, the analysis says so and stops.
- Every projected figure is marked as a projection with its assumption and formula. Analyses 38, 58, 59, 60 and 94–104 are "what if" arithmetic or reverse calculations on measured figures, and say so.
- The partial 2025 year is never used to crown a peak or a trend; peaks and trends are computed to 2024, and 2025 appears in tables and charts, labelled.

### Verification

An independent script (`build/verify.py`) re-read the raw CSV through a different code path from the one that built the snapshot, recomputed 59 figures, then opened the app in a headless browser and read the figure actually rendered on screen for comparison. Result: **59 of 59 match**. Allowed differences are display rounding only.

The full table is inside the app on the sources screen and in `data/verify.json`.

### What the data shows, and is worth knowing

- **Egypt's story is gas.** Total generation rose from 73.3 TWh in 2000 to 237.6 in 2024 (5.0% a year), and 91.3% of that increase came from fossil fuels. Gas alone went from a 57.5% share to 77.9%.
- **Hydro did not fall; its share did.** Hydro generation went 14.2 to 15.5 TWh while its share fell from 19.3% to 6.5%, because the grid grew faster.
- **Wind and solar exist but are small.** 13.0 TWh in 2024 (5.5% of generation), up from 1.9 in 2015.
- **Intensity did not improve.** 525.6 gCO₂e/kWh in 2000 to 570.0 in 2024, so a kWh in 2024 was not cleaner than one in 2000.
- **Published coal is zero, and there is no nuclear yet** for Egypt in Ember's data to 2025.
- **Implied utilisation fell** from 63.7% in 2000 to 43.8% in 2024: each installed GW works fewer hours.

### Limits you should know

- The newest year (2025) has partial coverage: 95 of 209 countries. That is why the base year is 2024.
- Ember's methodology says the latest year is often estimated from monthly data, and that regional and world figures for missing countries are estimated from historical trends. Those are Ember's estimates, not this app's.
- Shares are of generation, not consumption.
- Emissions use full-lifecycle factors from several studies; Ember says the figures may be conservative and that methane uncertainty is large. They are for directional comparison.
- Bioenergy counts as renewable under Ember's definition, with Ember's own caveat about its climate impact.
- Capacity is year-end, so the utilisation computed from it is approximate, not an operating rate. Ember warns that Egypt's gas and oil capacity split may be imprecise because plants co-fire both.
- Zero means "no generation"; a blank means "no published figure". The app fills no blank and never reads a blank as zero.
- The app does not explain why anything changed. It describes what the numbers did and stops there.

![Comparison](shots/10-compare-en.png)

![Sources and verification](shots/14-verify-en.png)

![A data-quality analysis](shots/02-overview-en.png)

![Sensitivity of emissions to the clean share](shots/07-analysis-controls-en.png)

### Files

See the Arabic section above for the full tree. In short: `Ember.html` is the app; `README.md`, `LOG.md` and `CODE-GUIDE.md` document it; `Ember-source.zip` holds everything including the raw CSV and the build scripts; `shots/` holds the screenshots in this file; `data/` holds the snapshot and the verification results.

### Rebuilding

```bash
bash build/fetch.sh          # download Ember's file and check its fingerprint
python3 build/snapshot.py    # build data/snapshot.json from the raw file
python3 build/gen_app.py     # assemble Ember.html
python3 build/verify.py      # re-run verification, update data/verify.json
python3 build/gen_app.py     # embed the verification table in the app
```

## لينكس / Linux

```bash
bash run.sh
# ثم افتح http://localhost:8000/Ember.html في المتصفح
```

نفس الخطوات من شِل: السكربت يبدأ سيرفر محلي على المنفذ 8000 (غيّره بـ `PORT=9000 bash run.sh`).

```bash
bash run.sh
# then open http://localhost:8000/Ember.html in the browser
```

The same steps from a shell: the script starts a local server on port 8000 (change it with `PORT=9000 bash run.sh`).
