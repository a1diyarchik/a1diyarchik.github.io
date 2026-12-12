
(() => {
    "use strict";

    // ==========================================
    // TRANSLATIONS: ENGLISH, KAZAKH, ITALIAN
    // ==========================================

    const dictionary = [

        // NAVIGATION

        ["Home", "Басты бет", "Home"],
        ["About", "Мен туралы", "Chi sono"],
        ["Projects", "Жобалар", "Progetti"],
        ["Skills", "Дағдылар", "Competenze"],
        ["Education", "Білім", "Formazione"],
        ["Contact", "Байланыс", "Contatti"],

        // HERO SECTION

        ["WELCOME TO MY PORTFOLIO",
            "ПОРТФОЛИОМА ҚОШ КЕЛДІҢІЗ",
            "BENVENUTI NEL MIO PORTFOLIO"],

        ["Hello, I'm",
            "Сәлем, мен",
            "Ciao, sono"],

        ["Aspiring Data Analyst & Data Scientist",
            "Болашақ деректер талдаушысы және деректер ғылымының маманы",
            "Aspirante Data Analyst e Data Scientist"],

        ["I transform complex datasets into actionable insights through data analytics, business intelligence, machine learning, and interactive visualization.",
            "Деректерді талдау, бизнес-аналитика, машиналық оқыту және интерактивті визуализация арқылы күрделі деректерден пайдалы қорытындылар шығарамын.",
            "Trasformo dataset complessi in informazioni utili attraverso l'analisi dei dati, la business intelligence, il machine learning e la visualizzazione interattiva."],

        ["Almaty, Kazakhstan · SDU University",
            "Алматы, Қазақстан · SDU университеті",
            "Almaty, Kazakistan · SDU University"],

        ["Explore My Projects",
            "Жобаларымды қарау",
            "Esplora i miei progetti"],

        ["GitHub Profile ↗",
            "GitHub профилі ↗",
            "Profilo GitHub ↗"],

        ["Download CV ↓",
            "Түйіндемені жүктеу ↓",
            "Scarica CV ↓"],

        ["Portfolio Projects",
            "Портфолио жобалары",
            "Progetti nel portfolio"],

        ["Records Analyzed",
            "Талданған жазбалар",
            "Record analizzati"],

        ["Live Dashboards",
            "Интерактивті дашбордтар",
            "Dashboard interattive"],

        ["ML Algorithms",
            "ML алгоритмдері",
            "Algoritmi ML"],

        // ABOUT ME

        ["01 / ABOUT ME",
            "01 / МЕН ТУРАЛЫ",
            "01 / CHI SONO"],

        ["Turning Data Into Insights",
            "Деректерден пайдалы қорытынды шығару",
            "Dai dati alle informazioni utili"],

        ["I am a senior Computer Science student at SDU University in Kazakhstan, with a strong interest in data analytics, business intelligence, and data science.",
            "Мен Қазақстандағы SDU университетінің Computer Science мамандығының соңғы курс студентімін. Деректерді талдауға, бизнес-аналитикаға және деректер ғылымына қызығамын.",
            "Sono uno studente all'ultimo anno di Informatica presso la SDU University in Kazakistan, con un forte interesse per l'analisi dei dati, la business intelligence e la data science."],

        ["My projects focus on transforming raw data into structured analytical datasets, identifying meaningful patterns, and communicating findings through interactive dashboards.",
            "Жобаларым бастапқы деректерді құрылымдауға, маңызды заңдылықтарды анықтауға және нәтижелерді интерактивті дашбордтар арқылы ұсынуға бағытталған.",
            "I miei progetti si concentrano sulla trasformazione dei dati grezzi in dataset strutturati, sull'identificazione di schemi significativi e sulla comunicazione dei risultati attraverso dashboard interattive."],

        ["I enjoy working with Python, SQL, Power BI, and modern data visualization tools to solve practical analytical problems.",
            "Практикалық аналитикалық мәселелерді шешу үшін Python, SQL, Power BI және заманауи визуализация құралдарымен жұмыс істегенді ұнатамын.",
            "Mi piace utilizzare Python, SQL, Power BI e moderni strumenti di visualizzazione per risolvere problemi analitici concreti."],

        ["My goal is to pursue a Master's degree in Data Analytics or Data Science and develop expertise in data-driven decision-making.",
            "Мақсатым — деректерді талдау немесе деректер ғылымы бойынша магистратурада оқып, деректерге негізделген шешім қабылдау саласында біліктілігімді арттыру.",
            "Il mio obiettivo è conseguire una laurea magistrale in Data Analytics o Data Science e sviluppare competenze nei processi decisionali basati sui dati."],

        ["Areas of Interest",
            "Қызығушылық бағыттары",
            "Aree di interesse"],

        ["Data Analytics",
            "Деректерді талдау",
            "Analisi dei dati"],

        ["Business Intelligence",
            "Бизнес-аналитика",
            "Business Intelligence"],

        ["Statistical Analysis",
            "Статистикалық талдау",
            "Analisi statistica"],

        ["Data Visualization",
            "Деректерді визуализациялау",
            "Visualizzazione dei dati"],

        ["Customer Analytics",
            "Клиенттерді талдау",
            "Analisi della clientela"],

        ["Data Science",
            "Деректер ғылымы",
            "Data Science"],

        ["Machine Learning",
            "Машиналық оқыту",
            "Machine Learning"],

        ["Predictive Analytics",
            "Болжамдық аналитика",
            "Analisi predittiva"],

        ["Explainable AI",
            "Түсіндірілетін жасанды интеллект",
            "Intelligenza artificiale spiegabile"],

        // PROJECTS SECTION

        ["02 / FEATURED PROJECTS",
            "02 / НЕГІЗГІ ЖОБАЛАР",
            "02 / PROGETTI IN EVIDENZA"],

        ["Selected Projects",
            "Таңдаулы жобалар",
            "Progetti selezionati"],

        ["End-to-end projects demonstrating data analytics, SQL analysis, business intelligence, machine learning, predictive modeling, and explainable artificial intelligence.",
            "Деректерді талдау, SQL, бизнес-аналитика, машиналық оқыту, болжамдық модельдеу және түсіндірілетін жасанды интеллект дағдыларын көрсететін толық циклді жобалар.",
            "Progetti end-to-end che dimostrano competenze in analisi dei dati, SQL, business intelligence, machine learning, modellazione predittiva e intelligenza artificiale spiegabile."],

        ["Key Features",
            "Негізгі мүмкіндіктер",
            "Caratteristiche principali"],

        ["Live Dashboard ↗",
            "Дашбордты ашу ↗",
            "Apri dashboard ↗"],

        ["Source Code ↗",
            "Бастапқы код ↗",
            "Codice sorgente ↗"],

        // PROJECT 1

        ["ECONOMIC DATA ANALYTICS",
            "ЭКОНОМИКАЛЫҚ ДЕРЕКТЕРДІ ТАЛДАУ",
            "ANALISI DEI DATI ECONOMICI"],

        ["European Cost of Living & Affordability Analytics",
            "Еуропадағы өмір сүру құны мен қаржылық қолжетімділікті талдау",
            "Analisi del costo della vita e dell'accessibilità economica in Europa"],

        ["An end-to-end analysis of European living costs, income levels, purchasing power, and consumer price differences using official Eurostat data.",
            "Eurostat ресми деректері негізінде Еуропадағы өмір сүру құнын, табыс деңгейін, сатып алу қабілетін және тұтыну бағаларының айырмашылықтарын кешенді талдау.",
            "Analisi completa del costo della vita, dei livelli di reddito, del potere d'acquisto e delle differenze nei prezzi al consumo in Europa, basata sui dati ufficiali Eurostat."],

        ["Countries", "Ел", "Paesi"],
        ["Observations", "Бақылау", "Osservazioni"],
        ["Period", "Кезең", "Periodo"],

        ["Data cleaning and integration",
            "Деректерді тазалау және біріктіру",
            "Pulizia e integrazione dei dati"],

        ["Purchasing power analysis",
            "Сатып алу қабілетін талдау",
            "Analisi del potere d'acquisto"],

        ["SQL-based economic analysis",
            "SQL негізіндегі экономикалық талдау",
            "Analisi economica con SQL"],

        ["Statistical correlation analysis",
            "Статистикалық корреляцияны талдау",
            "Analisi delle correlazioni statistiche"],

        ["Interactive European dashboard",
            "Еуропа бойынша интерактивті дашборд",
            "Dashboard interattiva sull'Europa"],

        // PROJECT 2

        ["BUSINESS INTELLIGENCE",
            "БИЗНЕС-АНАЛИТИКА",
            "BUSINESS INTELLIGENCE"],

        ["E-commerce Sales & Customer Analytics",
            "Электрондық коммерциядағы сатылымдар мен клиенттерді талдау",
            "Analisi delle vendite e dei clienti e-commerce"],

        ["A comprehensive business intelligence project analyzing retail sales, customer purchasing behavior, RFM segmentation, and cohort retention.",
            "Бөлшек сауда сатылымдарын, клиенттердің сатып алу мінез-құлқын, RFM сегменттеуін және когорттық сақталуын зерттейтін кешенді бизнес-аналитика жобасы.",
            "Progetto completo di business intelligence per analizzare le vendite al dettaglio, il comportamento d'acquisto, la segmentazione RFM e la fidelizzazione per coorti."],

        ["Raw Records",
            "Бастапқы жазбалар",
            "Record grezzi"],

        ["Gross Revenue",
            "Жалпы түсім",
            "Ricavi lordi"],

        ["Customers",
            "Клиенттер",
            "Clienti"],

        ["Sales and product performance analysis",
            "Сатылымдар мен тауарлардың нәтижелілігін талдау",
            "Analisi delle vendite e delle prestazioni dei prodotti"],

        ["SQL business analytics",
            "SQL арқылы бизнес-талдау",
            "Analisi aziendale con SQL"],

        ["10 RFM customer segments",
            "10 RFM клиент сегменті",
            "10 segmenti di clienti RFM"],

        ["12 monthly retention cohorts",
            "Клиенттерді сақтаудың 12 айлық когорты",
            "12 coorti mensili di fidelizzazione"],

        ["Interactive Power BI and Streamlit dashboards",
            "Power BI және Streamlit интерактивті дашбордтары",
            "Dashboard interattive in Power BI e Streamlit"],

        // PROJECT 3

        ["MACHINE LEARNING & PREDICTIVE ANALYTICS",
            "МАШИНАЛЫҚ ОҚЫТУ ЖӘНЕ БОЛЖАМДЫҚ АНАЛИТИКА",
            "MACHINE LEARNING E ANALISI PREDITTIVA"],

        ["Customer Churn Intelligence",
            "Клиенттердің кетуін болжау",
            "Analisi predittiva dell'abbandono dei clienti"],

        ["An end-to-end machine learning project for predicting customer churn, explaining model predictions using SHAP, and evaluating the financial impact of customer retention strategies.",
            "Клиенттердің кетуін болжауға, SHAP арқылы модель болжамдарын түсіндіруге және клиенттерді сақтау стратегияларының қаржылық әсерін бағалауға арналған машиналық оқыту жобасы.",
            "Progetto end-to-end di machine learning per prevedere l'abbandono dei clienti, spiegare le previsioni del modello tramite SHAP e valutare l'impatto finanziario delle strategie di fidelizzazione."],

        ["Test Recall",
            "Тест жиынындағы Recall",
            "Recall sul test set"],

        ["ML Models",
            "ML модельдері",
            "Modelli ML"],

        ["Exploratory data analysis and feature engineering",
            "Деректерді зерттеушілік талдау және белгілерді әзірлеу",
            "Analisi esplorativa dei dati e feature engineering"],

        ["Logistic Regression, Random Forest and XGBoost",
            "Логистикалық регрессия, Random Forest және XGBoost",
            "Regressione logistica, Random Forest e XGBoost"],

        ["Hyperparameter and threshold optimization",
            "Гиперпараметрлер мен шекті мәнді оңтайландыру",
            "Ottimizzazione degli iperparametri e della soglia"],

        ["SHAP-based explainable artificial intelligence",
            "SHAP негізіндегі түсіндірілетін жасанды интеллект",
            "Intelligenza artificiale spiegabile basata su SHAP"],

        ["Interactive churn prediction and ROI simulation",
            "Клиенттердің кетуін интерактивті болжау және ROI симуляциясы",
            "Previsione interattiva dell'abbandono e simulazione del ROI"],


        // PROJECT 4

        ["EDUCATIONAL & STATISTICAL ANALYTICS",
            "БІЛІМ БЕРУ ЖӘНЕ СТАТИСТИКАЛЫҚ ТАЛДАУ",
            "ANALISI EDUCATIVA E STATISTICA"],

        ["SDU Student Success Analytics",
            "SDU студенттерінің оқу үлгерімін талдау",
            "Analisi del successo accademico SDU"],

        ["An independent academic decision support prototype using synthetic student scenarios, advanced SQL, statistical modeling, and machine learning. Not official SDU statistics.",
            "Синтетикалық студенттік сценарийлерді, SQL, статистикалық модельдеуді және машиналық оқытуды қолданатын тәуелсіз академиялық шешімдерді қолдау прототипі. SDU-дың ресми статистикасы емес.",
            "Prototipo indipendente di supporto alle decisioni accademiche basato su scenari studenteschi sintetici, SQL avanzato, modellazione statistica e machine learning. Non rappresenta statistiche ufficiali di SDU."],

        ["Synthetic Records",
            "Синтетикалық жазбалар",
            "Record sintetici"],

        ["SQL Queries",
            "SQL сұраныстары",
            "Query SQL"],

        ["Statistical Tests",
            "Статистикалық тесттер",
            "Test statistici"],

        ["35 analytical visualizations",
            "35 аналитикалық визуализация",
            "35 visualizzazioni analitiche"],

        ["Hypothesis testing and ordinal logistic regression",
            "Гипотезаларды тексеру және реттік логистикалық регрессия",
            "Verifica delle ipotesi e regressione logistica ordinale"],

        ["Five ML models compared, including a baseline",
            "Базалық модельді қоса алғанда, бес ML моделін салыстыру",
            "Confronto di cinque modelli ML, incluso un modello di riferimento"],

        ["Gradient Boosting: test ROC-AUC 0.712, recall 81.8%, precision 23.7% on synthetic data",
            "Gradient Boosting: синтетикалық тест деректерінде ROC-AUC 0.712, recall 81.8%, precision 23.7%",
            "Gradient Boosting: ROC-AUC 0.712, recall 81.8%, precision 23.7% sul test sintetico"],

        ["Interactive Streamlit dashboard and fictional scenario simulator",
            "Streamlit интерактивті дашборды және ойдан шығарылған сценарийлер симуляторы",
            "Dashboard Streamlit interattiva e simulatore di scenari fittizi"],


        // TECHNICAL SKILLS

        ["03 / TECHNICAL SKILLS",
            "03 / ТЕХНИКАЛЫҚ ДАҒДЫЛАР",
            "03 / COMPETENZE TECNICHE"],

        ["Tools & Technologies",
            "Құралдар мен технологиялар",
            "Strumenti e tecnologie"],

        ["Programming",
            "Бағдарламалау",
            "Programmazione"],

        ["Data Cleaning",
            "Деректерді тазалау",
            "Pulizia dei dati"],

        ["Feature Engineering",
            "Белгілерді әзірлеу",
            "Feature Engineering"],

        ["Data Modeling",
            "Деректерді модельдеу",
            "Modellazione dei dati"],

        ["KPI Reporting",
            "KPI есептері",
            "Reportistica KPI"],

        ["Databases & Tools",
            "Дерекқорлар мен құралдар",
            "Database e strumenti"],

        ["Analytical Methods",
            "Аналитикалық әдістер",
            "Metodi analitici"],

        ["RFM Analysis",
            "RFM талдауы",
            "Analisi RFM"],

        ["Cohort Analysis",
            "Когорттық талдау",
            "Analisi per coorti"],

        ["Customer Retention",
            "Клиенттерді сақтау",
            "Fidelizzazione dei clienti"],

        ["Correlation Analysis",
            "Корреляциялық талдау",
            "Analisi delle correlazioni"],

        ["Logistic Regression",
            "Логистикалық регрессия",
            "Regressione logistica"],

        ["Classification",
            "Жіктеу",
            "Classificazione"],

        ["Model Optimization",
            "Модельді оңтайландыру",
            "Ottimizzazione dei modelli"],

        ["Cross-Validation",
            "Айқаспалы тексеру",
            "Validazione incrociata"],

        ["Hyperparameter Tuning",
            "Гиперпараметрлерді баптау",
            "Ottimizzazione degli iperparametri"],

        ["Threshold Optimization",
            "Шекті мәнді оңтайландыру",
            "Ottimizzazione della soglia"],

        ["Model Evaluation",
            "Модельді бағалау",
            "Valutazione dei modelli"],

        ["ML Pipelines",
            "ML конвейерлері",
            "Pipeline ML"],

        ["Feature Importance",
            "Белгілердің маңыздылығы",
            "Importanza delle variabili"],

        ["Risk Segmentation",
            "Тәуекелді сегменттеу",
            "Segmentazione del rischio"],

        ["ROI Simulation",
            "ROI симуляциясы",
            "Simulazione del ROI"],

        // EDUCATION

        ["04 / EDUCATION",
            "04 / БІЛІМ",
            "04 / FORMAZIONE"],

        ["Academic Background",
            "Академиялық білім",
            "Percorso accademico"],

        ["Current GPA",
            "Ағымдағы GPA",
            "GPA attuale"],

        ["out of 4.00",
            "4.00-ден",
            "su 4.00"],

        ["Currently Studying",
            "Қазіргі уақытта оқып жүрмін",
            "Attualmente in corso"],

        ["Bachelor's Degree in Computer Science",
            "Computer Science бойынша бакалавриат",
            "Laurea in Informatica"],

        ["Almaty, Kazakhstan",
            "Алматы, Қазақстан",
            "Almaty, Kazakistan"],

        ["Languages: Kazakh, English, Deutsch(Beginner), Russian.",
            "Тілдер: қазақ, ағылшын, неміс (бастапқы деңгей), орыс.",
            "Lingue: kazako, inglese, tedesco (principiante), russo."],

        ["Senior undergraduate student with academic interests in data analytics, software development, databases, and information technologies.",
            "Деректерді талдау, бағдарламалық жасақтама әзірлеу, дерекқорлар және ақпараттық технологияларға қызығатын бакалавриаттың соңғы курс студенті.",
            "Studente all'ultimo anno di laurea, con interessi accademici nell'analisi dei dati, nello sviluppo software, nei database e nelle tecnologie informatiche."],

        ["Computer Science",
            "Информатика",
            "Informatica"],

        ["Databases",
            "Дерекқорлар",
            "Database"],

        ["Data Analysis",
            "Деректерді талдау",
            "Analisi dei dati"],

        // IELTS

        ["ENGLISH PROFICIENCY",
            "АҒЫЛШЫН ТІЛІН МЕҢГЕРУ",
            "COMPETENZA IN INGLESE"],

        ["Overall Band Score",
            "Жалпы балл",
            "Punteggio complessivo"],

        ["Internationally recognized English language qualification demonstrating proficiency in academic English.",
            "Академиялық ағылшын тілін меңгеру деңгейін растайтын халықаралық сертификат.",
            "Qualifica linguistica riconosciuta a livello internazionale che attesta la competenza nell'inglese accademico."],

        ["Listening", "Тыңдалым", "Ascolto"],
        ["Reading", "Оқылым", "Lettura"],
        ["Writing", "Жазылым", "Scrittura"],
        ["Speaking", "Айтылым", "Espressione orale"],

        // CERTIFICATION

        ["CERTIFICATION",
            "СЕРТИФИКАТ",
            "CERTIFICAZIONE"],

        ["Introduction to Networks",
            "Желілерге кіріспе",
            "Introduzione alle reti"],

        ["Completed the Introduction to Networks course, covering networking fundamentals, IP addressing, network protocols, and basic network configuration.",
            "Желі негіздері, IP адрестеу, желілік хаттамалар және негізгі желі конфигурациясын қамтитын Introduction to Networks курсын аяқтадым.",
            "Ho completato il corso Introduction to Networks, dedicato ai fondamenti delle reti, all'indirizzamento IP, ai protocolli di rete e alla configurazione di base."],

        ["Networking",
            "Компьютерлік желілер",
            "Reti informatiche"],

        ["IP Addressing",
            "IP адрестеу",
            "Indirizzamento IP"],

        // INTERNATIONAL EXPERIENCE

        ["INTERNATIONAL EXPERIENCE",
            "ХАЛЫҚАРАЛЫҚ ТӘЖІРИБЕ",
            "ESPERIENZA INTERNAZIONALE"],

        ["USA", "АҚШ", "USA"],

        ["Summer Work & Travel",
            "Жазғы жұмыс және саяхат",
            "Programma estivo Work & Travel"],

        ["J-1 Cultural Exchange Program · 2026",
            "J-1 мәдени алмасу бағдарламасы · 2026",
            "Programma di scambio culturale J-1 · 2026"],

        ["Participated in an international cultural exchange program in the United States, gaining professional experience, developing intercultural communication skills, and improving my English in a multicultural environment.",
            "АҚШ-тағы халықаралық мәдени алмасу бағдарламасына қатысып, кәсіби тәжірибе жинадым, мәдениетаралық қарым-қатынас дағдыларымды дамыттым және көпмәдениетті ортада ағылшын тілімді жетілдірдім.",
            "Ho partecipato a un programma di scambio culturale negli Stati Uniti, acquisendo esperienza professionale, sviluppando competenze di comunicazione interculturale e migliorando il mio inglese in un ambiente multiculturale."],

        ["Adaptability",
            "Бейімделгіштік",
            "Adattabilità"],

        ["Communication",
            "Қарым-қатынас",
            "Comunicazione"],

        ["Teamwork",
            "Командалық жұмыс",
            "Lavoro di squadra"],

        ["Cultural Exchange",
            "Мәдени алмасу",
            "Scambio culturale"],

        // CONTACT SECTION

        ["05 / CONTACT",
            "05 / БАЙЛАНЫС",
            "05 / CONTATTI"],

        ["Let's Connect",
            "Байланысайық",
            "Restiamo in contatto"],

        ["Open to academic opportunities, internships, analytical projects, and professional collaboration.",
            "Академиялық мүмкіндіктерге, тағылымдамаларға, аналитикалық жобаларға және кәсіби ынтымақтастыққа ашықпын.",
            "Disponibile per opportunità accademiche, tirocini, progetti di analisi e collaborazioni professionali."],

        ["Contact Information ↗",
            "Байланыс ақпараты ↗",
            "Informazioni di contatto ↗"],

        ["Contact Information",
            "Байланыс ақпараты",
            "Informazioni di contatto"],

        ["Academic and professional inquiries.",
            "Академиялық және кәсіби сұрақтар.",
            "Richieste accademiche e professionali."],

        ["Explore my projects and source code.",
            "Жобаларым мен бастапқы кодты қараңыз.",
            "Esplora i miei progetti e il codice sorgente."],

        ["Curriculum Vitae",
            "Түйіндеме",
            "Curriculum vitae"],

        ["Explore my education, technical skills, projects, and professional experience.",
            "Білімім, техникалық дағдыларым, жобаларым және кәсіби тәжірибем туралы толығырақ біліңіз.",
            "Scopri la mia formazione, le competenze tecniche, i progetti e l'esperienza professionale."],

        ["Download Design CV ↓",
            "Дизайн нұсқасын жүктеу ↓",
            "Scarica CV grafico ↓"],

        ["Download ATS CV ↓",
            "ATS нұсқасын жүктеу ↓",
            "Scarica CV ATS ↓"],

        ["PDF · English · 1 Page",
            "PDF · Ағылшын тілінде · 1 бет",
            "PDF · Inglese · 1 pagina"],

        // FOOTER

        ["© 2026 Aldiyar Nassyrov. Data Analytics Portfolio.",
            "© 2026 Aldiyar Nassyrov. Деректерді талдау портфолиосы.",
            "© 2026 Aldiyar Nassyrov. Portfolio di analisi dei dati."],

        ["Back to top ↑",
            "Жоғарыға қайту ↑",
            "Torna in alto ↑"]

    ];

    // ==========================================
    // LANGUAGE CONFIGURATION
    // ==========================================

    const translations = Object.fromEntries(
        dictionary.map(([en, kk, it]) => [
            en,
            { en, kk, it }
        ])
    );

    const languages = {
        en: "English",
        kk: "Қазақша",
        it: "Italiano"
    };

    const pageTitles = {
        en: "Aldiyar Nassyrov | Data Analytics Portfolio",
        kk: "Aldiyar Nassyrov | Деректерді талдау портфолиосы",
        it: "Aldiyar Nassyrov | Portfolio di analisi dei dati"
    };

    const languageLabels = {
        en: "Website language",
        kk: "Сайт тілі",
        it: "Lingua del sito"
    };

    const menuLabels = {
        en: "Toggle navigation",
        kk: "Мәзірді ашу немесе жабу",
        it: "Apri o chiudi il menu"
    };

    // Normalize whitespace in HTML text

    function normalize(text) {
        return text.trim().replace(/\s+/g, " ");
    }

    // ==========================================
    // INITIALIZE LANGUAGE SWITCHER
    // ==========================================

    function initLanguageSwitcher() {

        const navbar = document.querySelector(".navbar");

        if (!navbar) {
            console.warn("Navbar was not found.");
            return;
        }

        if (document.getElementById("portfolio-language")) {
            return;
        }

        // Store original English text

        const originalTexts = [];

        const walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT
        );

        while (walker.nextNode()) {

            const node = walker.currentNode;

            if (!node.parentElement) continue;

            if (
                node.parentElement.closest(
                    "script, style, noscript, select, textarea"
                )
            ) {
                continue;
            }

            const key = normalize(node.nodeValue);

            if (
                Object.prototype.hasOwnProperty.call(
                    translations,
                    key
                )
            ) {

                originalTexts.push({
                    node: node,
                    key: key,
                    original: node.nodeValue
                });

            }

        }

        // ==========================================
        // CREATE LANGUAGE SELECT
        // ==========================================

        const languageSelect = document.createElement("select");

        languageSelect.id = "portfolio-language";

        languageSelect.className = "language-switcher";

        languageSelect.setAttribute(
            "aria-label",
            "Website language"
        );

        Object.entries(languages).forEach(
            ([code, name]) => {

                const option = document.createElement("option");

                option.value = code;
                option.textContent = name;
                option.lang = code;

                languageSelect.appendChild(option);

            }
        );

        navbar.appendChild(languageSelect);

        // ==========================================
        // APPLY SELECTED LANGUAGE
        // ==========================================

        function applyLanguage(language) {

            if (
                !Object.prototype.hasOwnProperty.call(
                    languages,
                    language
                )
            ) {
                language = "en";
            }

            originalTexts.forEach(item => {

                const translation =
                    translations[item.key][language];

                if (language === "en") {

                    item.node.nodeValue = item.original;

                } else if (translation) {

                    item.node.nodeValue = item.original.replace(
                        /\S[\s\S]*\S|\S/,
                        () => translation
                    );

                }

            });

            // Update HTML language

            document.documentElement.lang = language;

            // Update browser tab title

            document.title = pageTitles[language];

            // Update selected option

            languageSelect.value = language;

            languageSelect.setAttribute(
                "aria-label",
                languageLabels[language]
            );

            // Update accessibility labels

            const menuToggle =
                document.getElementById("menu-toggle");

            if (menuToggle) {

                menuToggle.setAttribute(
                    "aria-label",
                    menuLabels[language]
                );

            }

            // Save language preference

            try {

                localStorage.setItem(
                    "portfolio-language",
                    language
                );

            } catch (error) {

                console.warn(
                    "Language preference could not be saved.",
                    error
                );

            }

        }

        // ==========================================
        // LANGUAGE CHANGE EVENT
        // ==========================================

        languageSelect.addEventListener("change", () => {

            applyLanguage(languageSelect.value);

        });

        // ==========================================
        // RESTORE SAVED LANGUAGE
        // ==========================================

        let savedLanguage = "en";

        try {

            savedLanguage =
                localStorage.getItem("portfolio-language")
                || "en";

        } catch (error) {

            savedLanguage = "en";

        }

        applyLanguage(savedLanguage);

    }

    // ==========================================
    // START APPLICATION
    // ==========================================

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initLanguageSwitcher
        );

    } else {

        initLanguageSwitcher();

    }

})();
