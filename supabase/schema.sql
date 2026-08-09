-- شغّلي الكود ده في Supabase: SQL Editor > New query > Run

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null default 'بشرة',
  price numeric not null,
  old_price numeric,
  size text,
  stock int not null default 0,
  description text,
  ingredients text,
  usage_text text,
  featured boolean default false,
  created_at timestamptz default now()
);

create table if not exists orders (
  id text primary key,
  items jsonb not null,
  customer_name text not null,
  customer_phone text not null,
  customer_address text not null,
  notes text,
  governorate text not null,
  shipping numeric not null,
  subtotal numeric not null,
  total numeric not null,
  payment text default 'الدفع عند الاستلام',
  status text default 'قيد المراجعة',
  created_at timestamptz default now()
);

-- تفعيل الحماية على مستوى الصفوف
alter table products enable row level security;
alter table orders enable row level security;

-- الجميع يقدر يقرأ المنتجات (كتالوج عام)
create policy "public read products" on products for select using (true);

-- الكتابة (إضافة/تعديل/حذف) بتتم فقط من الـ API routes باستخدام service role key
-- ومن ثم مفيش سياسة insert/update/delete هنا للمستخدم العادي - ده مقصود للحماية.

-- إنشاء الطلبات مسموح للجميع (عميلة بتكمل طلب من غير تسجيل دخول)
create policy "public insert orders" on orders for insert with check (true);

-- منتجات تجريبية أولية
insert into products (name, category, price, old_price, size, stock, description, ingredients, usage_text, featured)
values
('سيروم الماس المضيء', 'بشرة', 450, 550, '30 مل', 24, 'سيروم مركز يمنح البشرة إشراقة فورية ويوحّد لونها مع الاستخدام المنتظم.', 'حمض الهيالورونيك، فيتامين C، مستخلص اللؤلؤ، زيت الجوجوبا.', 'تُوضع 3-4 نقاط على بشرة نظيفة صباحًا ومساءً مع تدليك خفيف.', true),
('كريم الترطيب الفاخر', 'بشرة', 380, null, '50 مل', 30, 'تركيبة غنية بالترطيب العميق تدوم حتى 24 ساعة دون أن تترك أثرًا دهنيًا.', 'زبدة الشيا، السيراميدات، حمض الهيالورونيك، فيتامين E.', 'يُدهن على الوجه والرقبة بحركات دائرية صباحًا ومساءً.', true),
('عطر Diamond Rose', 'عطور', 620, 750, '100 مل', 15, 'عطر نسائي فاخر بمزيج من الورد الدمشقي والمسك الأبيض.', 'زيت الورد الدمشقي، المسك الأبيض، خشب الصندل، الفانيليا.', 'يُرش على نقاط النبض: الرسغين والرقبة وخلف الأذنين.', true),
('ماسك الوجه اللامع', 'بشرة', 290, 350, '75 مل', 40, 'ماسك تألق فوري ينظف المسام بعمق ويترك البشرة ناعمة ومشرقة خلال 15 دقيقة.', 'الطين الأبيض، مستخلص الذهب، حمض الساليسيليك.', 'يُوضع طبقة رقيقة مرتين أسبوعيًا لمدة 15 دقيقة ثم يُشطف بالماء الفاتر.', false),
('زيت الشعر بالماس', 'شعر', 340, null, '60 مل', 22, 'زيت خفيف يمنح الشعر لمعانًا فوريًا ويحميه من التقصف والحرارة.', 'زيت الأرجان، زيت الجوجوبا، بروتين الحرير، فيتامين E.', 'تُوضع قطرات على أطراف الشعر الرطب أو الجاف حسب الحاجة.', false),
('طقم العناية الكاملة', 'أطقم', 890, 1150, '5 قطع', 12, 'طقم متكامل يجمع أهم منتجات العناية بالبشرة والشعر بسعر مميز، هدية مثالية.', 'يحتوي على السيروم، الكريم، الماسك، زيت الشعر، وحقيبة تغليف فاخرة.', 'يُستخدم كل منتج حسب تعليماته الموضحة على العبوة.', true);
