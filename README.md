# 🛒 React Shop — E-Commerce Storefront

تطبيق متجر إلكتروني تفاعلي (Single Page Application) مبني باستخدام **React 19** و **Tailwind CSS**، يركز على تطبيق معمارية نظيفة لإدارة الحالة، والعمليات الكاملة على المنتجات، وسلة مشتريات ذكية متزامنة.

---

## ✨ المميزات الرئيسية (Features)

* **إدارة المنتجات الكاملة (Full CRUD):** إضافة منتجات جديدة، عرضها في شبكة متجاوبة، تعديل بياناتها عبر نافذة منبثقة (Modal)، وحذفها مع رسالة تأكيد.
* **بحث لحظي (Real-time Search):** تصفية المنتجات فورياً أثناء الكتابة مع زر لإعادة ضبط البحث.
* **سلة مشتريات ذكية ومتزامنة (Smart Shopping Cart):**
  * التحكم في كمية كل منتج (`+` / `-`) أو حذفه من السلة.
  * حساب الإجمالي الكلي وعدد العناصر لحظياً.
  * **تزامن تلقائي (Data Normalization):** تخزين معرّف المنتج والكمية فقط، وربطهما بالبيانات الحية للمنتجات بحيث ينعكس أي تعديل في السعر أو حذف للمنتج مباشرةً على السلة.
  * إتمام الطلب (Checkout) وتفريغ السلة مع تأكيد العملية.
* **تنقل سلس بين الصفحات (Client-Side Routing):** مسارات ثابتة وديناميكية (`/`, `/product/:id`, `/cart`, `/about`) بدون إعادة تحميل الصفحة.
* **نظام إشعارات تفاعلي (Toast Notifications):** إشعارات منبثقة تختفي تلقائياً بعد 3 ثوانٍ مع تنظيف المؤقتات (`useEffect` cleanup).
* **حفظ دائم للبيانات (Data Persistence):** مزامنة تلقائية للمنتجات والسلة مع `localStorage`.

---

## 🛠️ التقنيات والأدوات المستخدمة (Tech Stack)

* **React 19** (Hooks, Context API, Custom Hooks)
* **React Router v7** (Declarative Routing, `useParams`, `useLocation`, `useNavigate`)
* **Tailwind CSS v4** (Responsive Grid & Modern Dark UI)
* **Lucide React** (Icons)
* **Vite** (Build Tool & Fast Refresh)

---

## 📁 هيكل المشروع (Project Structure)

```text
src/
├── components/        # مكونات الواجهة (الهيدر، الفوتر، الكروت، المودال، الإشعارات)
├── context/           # مخزن البيانات المركزي (ShopContext & ShopProvider)
├── hooks/             # هوك مخصص للوصول السريع للمخزن (useShop)
├── pages/             # صفحات التطبيق (HomePage, ProductPage, CartPage, AboutPage)
├── utils/             # دوال مساعدة (LocalStorage & ID Generator)
├── App.jsx            # هيكل التطبيق الرئيسي وتعريف المسارات
└── main.jsx           # نقطة انطلاق التطبيق
```

---

## 🚀 طريقة التشغيل محلياً (Getting Started)

1. **استنساخ المستودع (Clone):**
   ```bash
   git clone https://github.com/eslam985/simpleShope
   cd simpleShope
   ```

2. **تثبيت الحزم (Install Dependencies):**
   ```bash
   npm install
   ```

3. **تشغيل خادم التطوير (Run Development Server):**
   ```bash
   npm run dev
   ```

4. **تنسيق الكود (Format Code):**
   ```bash
   npm run format
   ```

<br>
