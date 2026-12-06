/* Task 02 content inventory CNT-01–CNT-48.
 * Keep identical keys in every language; edit translations together.
 * No external translation API or personal data collection.
 */
const PORTFOLIO_TRANSLATIONS = Object.freeze({
  kk: Object.freeze({
    "nav.home": "Басты бет", // CNT-01
    "nav.about": "Мен туралы", // CNT-02
    "nav.education": "Білім", // CNT-03
    "nav.skills": "Дағдылар", // CNT-04
    "nav.subjects": "Аяқталған пәндер", // CNT-05
    "nav.evidence": "Оқу тәжірибесі", // CNT-06
    "nav.achievements": "Жетістіктер", // CNT-07
    "nav.hobbies": "Қызығушылықтар", // CNT-08
    "nav.contact": "Байланыс", // CNT-09
    "nav.privacy": "Құпиялылық", // CNT-10
    "ui.language": "Тілді таңдаңыз", // CNT-11
    "ui.menu": "Мәзір", // CNT-12
    "ui.top": "Жоғарыға қайту", // CNT-13
    "language.kk": "Қазақша", // CNT-14
    "language.ru": "Русский", // CNT-15
    "language.en": "English", // CNT-16
    "home.name": "Bekmurat Kobylan Kumisbekuly", // CNT-17
    "home.intro": "Сәлем! Мен ҚБТУ-дың «Ақпараттық жүйелер» мамандығы бойынша 3-курс студентімін. Мен бағдарламалауды үйреніп жүрмін.", // CNT-18
    "home.goal": "Менің кәсіби мақсатым — Java Backend әзірлеушісі болу.", // CNT-19
    "about.description": "Менің атым — Bekmurat Kobylan Kumisbekuly. Мен ҚБТУ-да «Ақпараттық жүйелер» мамандығы бойынша оқимын. Java, C++ және Python бағдарламалау тілдерін үйреніп жүрмін. Болашақта Java Backend әзірлеушісі болғым келеді.", // CNT-20
    "education.university": "Университет: ҚБТУ", // CNT-21
    "education.major": "Мамандығы: Ақпараттық жүйелер", // CNT-22
    "education.year": "Оқу курсы: 3-курс", // CNT-23
    "education.school": "Бұрынғы мектебім: №222 мектеп", // CNT-24
    "skills.java": "Java — базалық деңгей", // CNT-25
    "skills.cpp": "C++ — базалық деңгей", // CNT-26
    "skills.python": "Python — базалық деңгей", // CNT-27
    "skills.description": "Мен бағдарламалау дағдыларымды дамытудамын.", // CNT-28
    "subjects.pp1": "Бағдарламалау принциптері 1. Бағдарламалау негіздері және қарапайым есептерді шешу.", // CNT-29
    "subjects.pp2": "Бағдарламалау принциптері 2. Бағдарламалау білімін әрі қарай дамыту және практикалық тапсырмалармен жұмыс.", // CNT-30
    "subjects.ads": "Алгоритмдер және деректер құрылымдары. Алгоритмдер, деректерді ұйымдастыру және есептерді шешу негіздері.", // CNT-31
    "evidence.description": "Мен PP1, PP2 және ADS пәндерін аяқтадым. Бұл пәндер менің бағдарламалау бойынша білім алу тәжірибемнің бір бөлігі.", // CNT-32
    "achievements.description": "Жетістігім — ҚБТУ оқу гранты.", // CNT-33
    "hobbies.description": "Менің қызығушылықтарым — футбол және серуендеу.", // CNT-34
    "career.description": "Менің мақсатым — Java Backend әзірлеушісі болу және бағдарламалау дағдыларымды дамыту.", // CNT-35
    "contact.description": "Кәсіби байланыс үшін менің GitHub профилімді пайдалана аласыз.", // CNT-36
    "contact.link": "GitHub профилімді ашу", // CNT-37
    "privacy.statement": "Бұл сайт келушілерден жеке деректерді сұрамайды. Мен аналитика немесе бақылау құралдарын қолданбаймын. Хостинг провайдері және GitHub өздерінің құпиялылық саясатына сәйкес техникалық деректерді өңдеуі мүмкін.", // CNT-38
    "footer.copyright": "© Bekmurat Kobylan Kumisbekuly", // CNT-39
    "footer.portfolio": "Жеке портфолио", // CNT-40
    "footer.privacy": "Құпиялылық", // CNT-41
    "footer.github": "GitHub профилі", // CNT-42
    "metadata.title": "Bekmurat Kobylan Kumisbekuly — Жеке портфолио", // CNT-43
    "metadata.description": "ҚБТУ-дың «Ақпараттық жүйелер» мамандығы студентінің жеке портфолиосы. Білімі, бағдарламалау дағдылары және Java Backend әзірлеушісі болу мақсаты.", // CNT-44
    "ui.skip": "Негізгі мазмұнға өту", // CNT-45
    "ui.openMenu": "Мәзірді ашу", // CNT-46
    "ui.closeMenu": "Мәзірді жабу", // CNT-47
    "contact.pending": "GitHub сілтемесі әлі берілген жоқ", // CNT-48
  }),
  ru: Object.freeze({
    "nav.home": "Главная", // CNT-01
    "nav.about": "Обо мне", // CNT-02
    "nav.education": "Образование", // CNT-03
    "nav.skills": "Навыки", // CNT-04
    "nav.subjects": "Пройденные дисциплины", // CNT-05
    "nav.evidence": "Учебный опыт", // CNT-06
    "nav.achievements": "Достижения", // CNT-07
    "nav.hobbies": "Увлечения", // CNT-08
    "nav.contact": "Контакты", // CNT-09
    "nav.privacy": "Конфиденциальность", // CNT-10
    "ui.language": "Выберите язык", // CNT-11
    "ui.menu": "Меню", // CNT-12
    "ui.top": "Вернуться наверх", // CNT-13
    "language.kk": "Қазақша", // CNT-14
    "language.ru": "Русский", // CNT-15
    "language.en": "English", // CNT-16
    "home.name": "Bekmurat Kobylan Kumisbekuly", // CNT-17
    "home.intro": "Привет! Я студент 3-го курса КБТУ по специальности «Информационные системы». Я изучаю программирование.", // CNT-18
    "home.goal": "Моя профессиональная цель — стать Java Backend разработчиком.", // CNT-19
    "about.description": "Меня зовут Bekmurat Kobylan Kumisbekuly. Я учусь в КБТУ по специальности «Информационные системы». Я изучаю языки программирования Java, C++ и Python. В будущем я хочу стать Java Backend разработчиком.", // CNT-20
    "education.university": "Университет: КБТУ", // CNT-21
    "education.major": "Специальность: Информационные системы", // CNT-22
    "education.year": "Курс обучения: 3-й курс", // CNT-23
    "education.school": "Предыдущая школа: школа №222", // CNT-24
    "skills.java": "Java — базовый уровень", // CNT-25
    "skills.cpp": "C++ — базовый уровень", // CNT-26
    "skills.python": "Python — базовый уровень", // CNT-27
    "skills.description": "Я продолжаю развивать навыки программирования.", // CNT-28
    "subjects.pp1": "Принципы программирования 1. Основы программирования и решение простых задач.", // CNT-29
    "subjects.pp2": "Принципы программирования 2. Дальнейшее изучение программирования и работа с практическими задачами.", // CNT-30
    "subjects.ads": "Алгоритмы и структуры данных. Основы алгоритмов, организации данных и решения задач.", // CNT-31
    "evidence.description": "Я завершил дисциплины PP1, PP2 и ADS. Эти дисциплины являются частью моего обучения программированию.", // CNT-32
    "achievements.description": "Моё достижение — образовательный грант КБТУ.", // CNT-33
    "hobbies.description": "Мои увлечения — футбол и прогулки.", // CNT-34
    "career.description": "Моя цель — стать Java Backend разработчиком и развивать навыки программирования.", // CNT-35
    "contact.description": "Для профессиональных контактов вы можете использовать мой профиль GitHub.", // CNT-36
    "contact.link": "Открыть мой профиль GitHub", // CNT-37
    "privacy.statement": "Этот сайт не запрашивает персональные данные посетителей. Я не использую инструменты аналитики или отслеживания. Хостинг-провайдер и GitHub могут обрабатывать технические данные в соответствии со своими политиками конфиденциальности.", // CNT-38
    "footer.copyright": "© Bekmurat Kobylan Kumisbekuly", // CNT-39
    "footer.portfolio": "Личное портфолио", // CNT-40
    "footer.privacy": "Конфиденциальность", // CNT-41
    "footer.github": "Профиль GitHub", // CNT-42
    "metadata.title": "Bekmurat Kobylan Kumisbekuly — Личное портфолио", // CNT-43
    "metadata.description": "Личное портфолио студента КБТУ по специальности «Информационные системы». Образование, навыки программирования и цель стать Java Backend разработчиком.", // CNT-44
    "ui.skip": "Перейти к основному содержанию", // CNT-45
    "ui.openMenu": "Открыть меню", // CNT-46
    "ui.closeMenu": "Закрыть меню", // CNT-47
    "contact.pending": "Ссылка на GitHub ещё не предоставлена", // CNT-48
  }),
  en: Object.freeze({
    "nav.home": "Home", // CNT-01
    "nav.about": "About Me", // CNT-02
    "nav.education": "Education", // CNT-03
    "nav.skills": "Skills", // CNT-04
    "nav.subjects": "Completed Subjects", // CNT-05
    "nav.evidence": "Learning Evidence", // CNT-06
    "nav.achievements": "Achievements", // CNT-07
    "nav.hobbies": "Hobbies", // CNT-08
    "nav.contact": "Contact", // CNT-09
    "nav.privacy": "Privacy", // CNT-10
    "ui.language": "Select Language", // CNT-11
    "ui.menu": "Menu", // CNT-12
    "ui.top": "Back to Top", // CNT-13
    "language.kk": "Қазақша", // CNT-14
    "language.ru": "Русский", // CNT-15
    "language.en": "English", // CNT-16
    "home.name": "Bekmurat Kobylan Kumisbekuly", // CNT-17
    "home.intro": "Hello! I am a third-year Information Systems student at KBTU. I am learning programming.", // CNT-18
    "home.goal": "My career goal is to become a Java Backend Developer.", // CNT-19
    "about.description": "My name is Bekmurat Kobylan Kumisbekuly. I study Information Systems at KBTU. I am learning Java, C++ and Python. In the future, I want to become a Java Backend Developer.", // CNT-20
    "education.university": "University: KBTU", // CNT-21
    "education.major": "Major: Information Systems", // CNT-22
    "education.year": "Year of study: 3rd year", // CNT-23
    "education.school": "Previous school: School No. 222", // CNT-24
    "skills.java": "Java — Basic level", // CNT-25
    "skills.cpp": "C++ — Basic level", // CNT-26
    "skills.python": "Python — Basic level", // CNT-27
    "skills.description": "I am developing my programming skills.", // CNT-28
    "subjects.pp1": "Programming Principles I. Basic programming concepts and simple problem-solving.", // CNT-29
    "subjects.pp2": "Programming Principles II. Further study of programming and practical programming tasks.", // CNT-30
    "subjects.ads": "Algorithms and Data Structures. Basic algorithms, data organization and problem-solving.", // CNT-31
    "evidence.description": "I have completed PP1, PP2 and ADS. These subjects are part of my programming education.", // CNT-32
    "achievements.description": "My achievement is a KBTU scholarship grant.", // CNT-33
    "hobbies.description": "My hobbies are football and walking.", // CNT-34
    "career.description": "My goal is to become a Java Backend Developer and improve my programming skills.", // CNT-35
    "contact.description": "For professional contact, you can visit my GitHub profile.", // CNT-36
    "contact.link": "View my GitHub profile", // CNT-37
    "privacy.statement": "This website does not request personal data from visitors. I do not use analytics or tracking tools. The hosting provider and GitHub may process technical data according to their own privacy policies.", // CNT-38
    "footer.copyright": "© Bekmurat Kobylan Kumisbekuly", // CNT-39
    "footer.portfolio": "Personal Portfolio", // CNT-40
    "footer.privacy": "Privacy", // CNT-41
    "footer.github": "GitHub Profile", // CNT-42
    "metadata.title": "Bekmurat Kobylan Kumisbekuly — Personal Portfolio", // CNT-43
    "metadata.description": "Personal portfolio of a KBTU Information Systems student. Education, programming skills and the goal of becoming a Java Backend Developer.", // CNT-44
    "ui.skip": "Skip to main content", // CNT-45
    "ui.openMenu": "Open menu", // CNT-46
    "ui.closeMenu": "Close menu", // CNT-47
    "contact.pending": "GitHub link is not available yet", // CNT-48
  }),
});
