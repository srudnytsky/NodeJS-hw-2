import express from 'express';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 3000;

// Init SQLite DB
const db = new DatabaseSync(join(__dirname, 'prisma', 'dev.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS announcements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    price REAL NOT NULL,
    category TEXT NOT NULL,
    contactInfo TEXT NOT NULL,
    createdAt TEXT NOT NULL
  )
`);

// Seed demo data if the table is empty
const rowCount = db.prepare('SELECT COUNT(*) as cnt FROM announcements').get().cnt;
if (rowCount === 0) {
  const insert = db.prepare(
    'INSERT INTO announcements (title, description, price, category, contactInfo, createdAt) VALUES (?, ?, ?, ?, ?, ?)'
  );

  const seeds = [
    {
      title: 'MacBook Pro 14" M3 — відмінний стан',
      description: `Продам MacBook Pro 14 дюймів з чипом Apple M3, 16 ГБ RAM, SSD 512 ГБ.
Колір: Space Black. Куплений у грудні 2023, використовувався акуратно, подряпин немає.
У комплекті: оригінальний зарядний пристрій MagSafe 3, коробка, документи.
Причина продажу — перехід на стаціонарний ПК для роботи.
Акумулятор тримає заряд весь робочий день. Перегріву не спостерігалось.`,
      price: 72000,
      category: 'sale',
      contactInfo: 'telegram: @macbook_seller або +38 067 411 2233',
      createdAt: new Date('2025-03-15T10:30:00').toISOString(),
    },
    {
      title: 'Розробка сайтів та лендінгів під ключ',
      description: `Займаюсь розробкою сайтів будь-якої складності: лендінги, корпоративні сайти, інтернет-магазини.
Стек: React / Next.js, Node.js, PostgreSQL, Tailwind CSS.
Терміни: лендінг — 3–5 днів, повноцінний сайт — від 2 тижнів.
Надаю технічну підтримку після здачі проекту протягом 30 днів безкоштовно.
Є портфоліо з 20+ виконаних проектів, готовий показати за запитом.`,
      price: 8500,
      category: 'service',
      contactInfo: 'email: dev.mykola@gmail.com',
      createdAt: new Date('2025-03-18T14:00:00').toISOString(),
    },
    {
      title: 'Шукаю роботу Junior Frontend Developer',
      description: `Шукаю першу роботу як Frontend Developer (Junior рівень).
Навички: HTML, CSS, JavaScript (ES6+), React, Git, базовий TypeScript.
Є 3 pet-проекти: todo-app, погодний застосунок, клон Trello.
Готовий до навчання, виконання тестових завдань, фултайм або пів-ставка.
Локація: Київ, готовий до гібридного формату або повністю remote.`,
      price: 25000,
      category: 'job',
      contactInfo: 'LinkedIn: linkedin.com/in/oleksiy-dev або oleksiy.frontend@ukr.net',
      createdAt: new Date('2025-03-20T09:15:00').toISOString(),
    },
    {
      title: 'iPhone 15 Pro 256 ГБ Natural Titanium',
      description: `Продам iPhone 15 Pro, 256 ГБ, колір Natural Titanium.
Стан: ідеальний, без єдиної подряпини. Завжди був у чохлі та зі склом.
Акумулятор: 98% ємності (перевірено в налаштуваннях).
Комплект повний: коробка, кабель USB-C, документи, чек з магазину.
Face ID, всі кнопки та динаміки працюють бездоганно.`,
      price: 45000,
      category: 'sale',
      contactInfo: '+38 050 987 6543',
      createdAt: new Date('2025-03-22T11:00:00').toISOString(),
    },
    {
      title: 'Репетитор з математики — ЗНО/ДПА підготовка',
      description: `Проводжу індивідуальні заняття з математики для школярів 9–11 класу.
Спеціалізація: підготовка до ЗНО, ДПА, олімпіади.
Досвід: 7 років репетиторства, 85% учнів склали ЗНО на 180+ балів.
Формат: онлайн (Zoom/Google Meet) або вдома у учня (райони: Шевченківський, Оболонь).
Перше пробне заняття — безкоштовно.`,
      price: 450,
      category: 'service',
      contactInfo: 'Вікторія, viber/telegram: +38 063 222 1100',
      createdAt: new Date('2025-03-25T16:45:00').toISOString(),
    },
    {
      title: 'Продам велосипед Trek Marlin 7 (2023)',
      description: `Trek Marlin 7, розмір рами M (17.5"), колесо 29".
Куплений у квітні 2023, проїжджено близько 800 км, стан хороший.
Обслуговувався у веломайстерні двічі. Нова ланцюг встановлена у вересні.
Колір: Matte Nautical Navy. Є крила, підніжка, замок у подарунок.
Причина продажу — переїзд за кордон.`,
      price: 18500,
      category: 'sale',
      contactInfo: 'Андрій, +38 097 333 4455, дзвонити після 17:00',
      createdAt: new Date('2025-03-28T08:30:00').toISOString(),
    },
    {
      title: 'SMM-менеджер / контент-маркетолог — фріланс',
      description: `Пропоную послуги SMM та контент-маркетингу для малого та середнього бізнесу.
Що входить: ведення Instagram/Facebook, розробка контент-плану, написання постів, базова графіка в Canva, звіти щомісяця.
Досвід 3 роки: працювала з кафе, салонами краси, інтернет-магазинами.
Ціна вказана за місяць ведення (2 пости на день, stories, reels).`,
      price: 6000,
      category: 'service',
      contactInfo: 'Аліна, instagram: @alina.smm.ua або alina.smm@gmail.com',
      createdAt: new Date('2025-04-01T12:00:00').toISOString(),
    },
    {
      title: 'Шукаємо Python Backend Developer (Middle)',
      description: `IT-компанія SoftBridge шукає Python розробника на постійну роботу.
Вимоги: Python 3.10+, FastAPI або Django, PostgreSQL, Docker, Git.
Буде плюсом: досвід з Redis, Celery, AWS.
Умови: remote або офіс у Львові, зарплата $1500–2200 залежно від досвіду, 20 днів відпустки, оплата навчання.
Відповімо протягом 2 робочих днів.`,
      price: 60000,
      category: 'job',
      contactInfo: 'hr@softbridge.ua або LinkedIn: SoftBridge Ukraine',
      createdAt: new Date('2025-04-03T10:00:00').toISOString(),
    },
    {
      title: 'Аренда авто Toyota Camry 2022 — подобово',
      description: `Здам в оренду Toyota Camry 2022 року (2.5 бензин, автомат).
Стан відмінний, пробіг 28 000 км. Є всі документи.
Умови оренди: від 3 днів, застава 10 000 грн повертається.
Включено: КАСКО, необмежений пробіг по Україні, дитяче крісло за запитом.
Розташування авто: Харків, вул. Сумська.`,
      price: 1800,
      category: 'other',
      contactInfo: '+38 066 555 7788, Дмитро (viber/telegram)',
      createdAt: new Date('2025-04-05T09:00:00').toISOString(),
    },
    {
      title: 'Продам диван-кутовий IKEA FRIHETEN',
      description: `Продам кутовий диван IKEA FRIHETEN з функцією сну та ящиком для зберігання.
Колір: темно-сірий (Skiftebo dark grey). Розміри: 230×151 см.
Куплений 2 роки тому, стан гарний — невелике потертя на підлокітнику (на фото).
Матрац для сну включений. Самовивіз з Дніпра (Амур-Нижньодніпровський район).
Допоможу розібрати, але доставка за рахунок покупця.`,
      price: 9500,
      category: 'sale',
      contactInfo: 'Оксана, +38 095 111 2244',
      createdAt: new Date('2025-04-08T15:20:00').toISOString(),
    },
    {
      title: 'Фотограф на весілля та сімейні фотосесії',
      description: `Професійний фотограф з 5-річним досвідом. Спеціалізація: весілля, love story, сімейні та дитячі фотосесії.
Що отримаєте: 400–600 оброблених фото у форматі RAW+JPG, готові за 14 днів, галерея онлайн.
Обладнання: Sony A7 IV + набір об'єктивів, спалах.
Географія: Одеса та область, виїзд до 100 км включено в ціну.
Ціна вказана за повний день зйомки (8 годин).`,
      price: 12000,
      category: 'service',
      contactInfo: 'instagram: @photo.by.roman або roman.photo.odesa@gmail.com',
      createdAt: new Date('2025-04-10T11:30:00').toISOString(),
    },
    {
      title: 'Загублено собаку — Хаскі, Подільський район Києва',
      description: `Загубився собака породи Сибірський Хаскі, кличка Зевс.
Стать: самець, вік 3 роки. Забарвлення: чорно-біле, очі блакитні.
На шиї нашийник яскраво-жовтого кольору.
Загубився 12 квітня в районі парку "Наталка" (Оболонь, Київ).
Винагорода гарантована. Будь ласка, телефонуйте в будь-який час!`,
      price: 0,
      category: 'other',
      contactInfo: 'Марина, +38 067 999 0011 — дзвонити або писати в telegram',
      createdAt: new Date('2025-04-12T07:00:00').toISOString(),
    },
  ];

  for (const s of seeds) {
    insert.run(s.title, s.description, s.price, s.category, s.contactInfo, s.createdAt);
  }
  console.log(`✅ Seeded ${seeds.length} demo announcements`);
}

// Prisma-like helper
const prisma = {
  announcement: {
    findMany({ where = {}, orderBy = { createdAt: 'desc' }, skip = 0, take = 10 } = {}) {
      let sql = 'SELECT * FROM announcements';
      const params = [];
      if (where.title?.contains) {
        sql += ' WHERE title LIKE ? COLLATE NOCASE';
        params.push(`%${where.title.contains}%`);
      }
      const dir = Object.values(orderBy)[0]?.toUpperCase() || 'DESC';
      sql += ` ORDER BY createdAt ${dir}`;
      sql += ' LIMIT ? OFFSET ?';
      params.push(take, skip);
      return db.prepare(sql).all(...params);
    },
    count({ where = {} } = {}) {
      let sql = 'SELECT COUNT(*) as cnt FROM announcements';
      const params = [];
      if (where.title?.contains) {
        sql += ' WHERE title LIKE ? COLLATE NOCASE';
        params.push(`%${where.title.contains}%`);
      }
      return db.prepare(sql).get(...params).cnt;
    },
    findUnique({ where }) {
      return db.prepare('SELECT * FROM announcements WHERE id = ?').get(where.id) || null;
    },
    create({ data }) {
      const now = new Date().toISOString();
      const stmt = db.prepare(
        'INSERT INTO announcements (title, description, price, category, contactInfo, createdAt) VALUES (?, ?, ?, ?, ?, ?)'
      );
      const result = stmt.run(data.title, data.description, data.price, data.category, data.contactInfo, now);
      return this.findUnique({ where: { id: result.lastInsertRowid } });
    },
    delete({ where }) {
      db.prepare('DELETE FROM announcements WHERE id = ?').run(where.id);
    }
  }
};

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');
app.set('views', join(__dirname, 'views'));

// GET / — головна сторінка
app.get('/', async (req, res, next) => {
  try {
    const { search = '', sort = 'newest', page = 1 } = req.query;
    const pageNum = Math.max(1, Number(page) || 1);
    const perPage = 10;
    const skip = (pageNum - 1) * perPage;

    const where = {};
    if (search) {
      where.title = { contains: search };
    }

    const orderBy = { createdAt: sort === 'oldest' ? 'asc' : 'desc' };

    const announcements = prisma.announcement.findMany({ where, orderBy, skip, take: perPage });
    const total = prisma.announcement.count({ where });
    const totalPages = Math.ceil(total / perPage);

    res.render('index', {
      announcements,
      search,
      sort,
      currentPage: pageNum,
      totalPages
    });
  } catch (err) {
    next(err);
  }
});

// GET /announcements — форма створення
app.get('/announcements', (req, res) => {
  res.render('new', { errors: {}, data: null });
});

// POST /announcements — створити оголошення
app.post('/announcements', async (req, res, next) => {
  try {
    const { title, description, price, category, contactInfo } = req.body;
    const errors = {};

    if (!title || title.trim().length < 5) {
      errors.title = 'Назва має бути не менше 5 символів';
    } else if (title.trim().length > 100) {
      errors.title = 'Назва має бути не більше 100 символів';
    }

    if (!description || description.trim().length < 10) {
      errors.description = 'Опис має бути не менше 10 символів';
    }

    if (!price || isNaN(price) || Number(price) <= 0) {
      errors.price = 'Ціна має бути додатним числом';
    }

    const validCategories = ['sale', 'service', 'job', 'other'];
    if (!validCategories.includes(category)) {
      errors.category = 'Оберіть категорію';
    }

    if (!contactInfo || contactInfo.trim().length < 5) {
      errors.contactInfo = 'Контактна інформація має бути не менше 5 символів';
    }

    if (Object.keys(errors).length > 0) {
      return res.render('new', { errors, data: req.body });
    }

    const announcement = prisma.announcement.create({
      data: {
        title: title.trim(),
        description: description.trim(),
        price: Number(price),
        category,
        contactInfo: contactInfo.trim()
      }
    });

    res.redirect(`/announcements/${announcement.id}`);
  } catch (err) {
    next(err);
  }
});

// GET /announcements/:id — переглянути оголошення
app.get('/announcements/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const announcement = prisma.announcement.findUnique({ where: { id } });

    if (!announcement) {
      return res.status(404).render('404', { message: 'Оголошення не знайдено' });
    }

    res.render('announcement', { announcement });
  } catch (err) {
    next(err);
  }
});

// DELETE /announcements/:id — видалити оголошення
app.delete('/announcements/:id', async (req, res, next) => {
  try {
    prisma.announcement.delete({ where: { id: Number(req.params.id) } });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

// 404 Handler
app.use((req, res) => {
  res.status(404).render('404', { message: 'Сторінку не знайдено' });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', { error: err });
});

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});