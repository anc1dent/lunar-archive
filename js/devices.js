const DEVICES_DATA = [
  {
    id: "01",
    image: "assets/lro.jpg",
    en: {
      category: "LUNAR ORBITER DATABASE",
      title: "Lunar Reconnaissance Orbiter (LRO)",
      description: [
        "Launched in June 2009, NASA's Lunar Reconnaissance Orbiter has created the most detailed 3D maps of the Moon's surface ever produced, identifying safe landing sites, potential resources, and radiation environments for future astronauts.",
        "Mission rationale: Before returning humans to the Moon under the Artemis program, engineers needed high-resolution topography, lighting conditions near the lunar poles, and confirmation of water ice deposits inside permanently shadowed craters.",
        "Scientific significance: LRO continues to operate in lunar orbit, imaging historic Apollo landing sites, tracking fresh impact craters, and providing critical navigation data for international lunar landers."
      ],
      facts: [
        { label: "Target Body", value: "The Moon (Polar Orbit)" },
        { label: "Launch Year", value: "2009" },
        { label: "Agency", value: "NASA" },
        { label: "Status", value: "Active in Lunar Orbit" }
      ]
    },
    ua: {
      category: "БАЗА МІСЯЧНИХ ОРБІТАЛЬНИХ АПАРАТІВ",
      title: "Lunar Reconnaissance Orbiter (LRO)",
      description: [
        "Запущений у червні 2009 року орбітальний апарат NASA LRO створив найдетальніші тривимірні карти поверхні Місяця в історії, визначивши безпечні місця для посадки, потенційні ресурси та рівень радіації для майбутніх астронавтів.",
        "Обґрунтування місії: Перед поверненням людей на Місяць у межах програми Artemis інженерам потрібні були високоточні дані про рельєф, освітленість поблизу полюсів та підтвердження запасів водяного льоду у вічно затінених кратерах.",
        "Наукове значення: LRO продовжує працювати на орбіті Місяця, знімаючи історичні місця посадок місій Apollo, фіксуючи нові ударні кратери та забезпечуючи навігаційні дані для сучасних посадкових модулів."
      ],
      facts: [
        { label: "Об'єкт дослідження", value: "Місяць (полярна орбіта)" },
        { label: "Рік запуску", value: "2009" },
        { label: "Агентство", value: "NASA" },
        { label: "Статус", value: "Працює на орбіті Місяця" }
      ]
    }
  },
  {
    id: "02",
    image: "assets/clementine.jpg",
    en: {
      category: "DEEP SPACE & LUNAR MAPPING",
      title: "Clementine Spacecraft",
      description: [
        "Launched in 1994 as a joint mission between the Ballistic Missile Defense Organization and NASA, Clementine tested lightweight spacecraft sensors while mapping the entire lunar surface across multiple spectral bands.",
        "Mission rationale: Scientists needed global mineralogical data of the Moon and wanted to verify early radar indications that water ice might exist near the lunar south pole.",
        "Scientific significance: Clementine produced the first complete digital topographic map of the Moon and discovered evidence of ice in the Shackleton crater region, reshaping modern lunar exploration."
      ],
      facts: [
        { label: "Target Body", value: "The Moon" },
        { label: "Launch Year", value: "1994" },
        { label: "Agency", value: "BMDO / NASA" },
        { label: "Status", value: "Heliocentric Orbit (Retired)" }
      ]
    },
    ua: {
      category: "КАРТОГРАФУВАННЯ ГЛИБОКОГО КОСМОСУ ТА МІСЯЦЯ",
      title: "Космічний апарат Clementine",
      description: [
        "Запущений у 1994 році як спільна місія NASA та оборонного відомства США, апарат Clementine випробовував легкі космічні сенсори та вперше провів мультиспектральну зйомку всієї поверхні Місяця.",
        "Обґрунтування місії: Вченим були потрібні глобальні дані про мінеральний склад Місяця, а також перевірка радарних сигналів, які вказували на можливу наявність водяного льоду біля південного полюса.",
        "Наукове значення: Clementine створив першу повну цифрову топографічну карту Місяця та виявив ознаки льоду в районі кратера Шеклтон, що кардинально змінило стратегію дослідження супутника."
      ],
      facts: [
        { label: "Об'єкт дослідження", value: "Місяць" },
        { label: "Рік запуску", value: "1994" },
        { label: "Агентство", value: "BMDO / NASA" },
        { label: "Статус", value: "Геліоцентрична орбіта (завершено)" }
      ]
    }
  },
  {
    id: "03",
    image: "assets/helioswarm.jpg",
    en: {
      category: "HELIOPHYSICS CONSTELLATION",
      title: "The HelioSwarm Mission",
      description: [
        "The Sun continuously emits streams of particles and energy, forming a complex space weather system near Earth. NASA's HelioSwarm mission is designed to capture the first multiscale, 3D measurements of solar wind turbulence.",
        "Mission rationale: Studying plasma turbulence across vast spatial scales requires simultaneous measurements from multiple points in space—something a single spacecraft cannot achieve.",
        "Configuration & significance: Planned for launch in 2029, HelioSwarm uses one central hub spacecraft and eight co-orbiting small satellites to protect astronauts, satellites, and GPS navigation from space weather."
      ],
      facts: [
        { label: "Target Region", value: "Earth-Moon Space / Solar Wind" },
        { label: "Planned Launch", value: "2029" },
        { label: "Architecture", value: "1 Hub + 8 SmallSats" },
        { label: "Status", value: "In Development (NASA)" }
      ]
    },
    ua: {
      category: "ГЕЛІОФІЗИЧНЕ СУЗІР'Я СУПУТНИКІВ",
      title: "Місія HelioSwarm",
      description: [
        "Сонце безперервно випромінює потоки заряджених частинок та енергії, формуючи складну систему космічної погоди поблизу Землі. Місія NASA HelioSwarm створена для першого тривимірного вимірювання турбулентності сонячного вітру.",
        "Обґрунтування місії: Вивчення турбулентності плазми у великих масштабах потребує одночасних замірів із різних точок простору, чого неможливо досягти одним супутником.",
        "Конфігурація та значення: Запуск заплановано на 2029 рік. Рой складатиметься з одного головного апарата-хаба та восьми малих супутників, що допоможе захистити астронавтів, зв'язок та системи GPS."
      ],
      facts: [
        { label: "Регіон роботи", value: "Навколоземний простір / Сонячний вітер" },
        { label: "Плановий запуск", value: "2029" },
        { label: "Архітектура", value: "1 хаб + 8 малих супутників" },
        { label: "Статус", value: "У розробці (NASA)" }
      ]
    }
  },
  {
    id: "04",
    image: "assets/moms.jpg",
    en: {
      category: "EARTH & ORBITAL IMAGING",
      title: "MOMS (Modular Optoelectronic Multispectral Scanner)",
      description: [
        "Developed in Germany and flown aboard the Space Shuttle and the Mir space station, MOMS pioneered high-resolution digital stereo and multispectral imaging of planetary surfaces from orbit.",
        "Mission rationale: Engineers needed compact, modular optical sensors capable of generating precise 3D elevation models and environmental maps without bulky film-return systems.",
        "Scientific significance: The optical technologies validated by MOMS laid the foundation for modern planetary stereo cameras used on lunar and Martian reconnaissance orbiters."
      ],
      facts: [
        { label: "Platform", value: "Space Shuttle / Mir Station" },
        { label: "Operational Era", value: "1983 – 1996" },
        { label: "Agency", value: "DLR / NASA" },
        { label: "Status", value: "Mission Completed" }
      ]
    },
    ua: {
      category: "ОРБІТАЛЬНЕ ОПТИЧНЕ СКАНУВАННЯ",
      title: "MOMS (Модульний оптоелектронний сканер)",
      description: [
        "Розроблений у Німеччині та випробуваний на борту шатлів Space Shuttle і станції «Мир», прилад MOMS став піонером цифрової стерео- та мультиспектральної зйомки поверхонь із космосу.",
        "Обґрунтування місії: Інженерам були потрібні компактні модульні оптичні сенсори, здатні створювати точні 3D-моделі рельєфу без використання застарілих плівкових систем.",
        "Наукове значення: Технології, відпрацьовані на MOMS, лягли в основу сучасних планетарних стереокамер, які сьогодні працюють на орбітах Місяця та Марса."
      ],
      facts: [
        { label: "Платформа", value: "Space Shuttle / Станція «Мир»" },
        { label: "Роки роботи", value: "1983 – 1996" },
        { label: "Агентство", value: "DLR / NASA" },
        { label: "Статус", value: "Місію завершено" }
      ]
    }
  },
  {
    id: "05",
    image: "assets/opportunity.jpg",
    en: {
      category: "MARS SURFACE ROVER",
      title: "Mars Exploration Rover: Opportunity",
      description: [
        "Landing on Mars in January 2004 for a planned 90-sol mission, NASA's Opportunity rover operated for nearly 15 years, traveling a record 45.16 kilometers across Meridiani Planum.",
        "Mission rationale: Opportunity was sent to search for geological evidence of past liquid water on Mars by analyzing rocks, soils, and crater walls.",
        "Scientific significance: Opportunity discovered hematite 'blueberries' and clay minerals proving that ancient Mars once hosted neutral, habitable liquid water, before a global dust storm ended its mission in 2018."
      ],
      facts: [
        { label: "Target Body", value: "Mars (Meridiani Planum)" },
        { label: "Mission Duration", value: "2004 – 2018 (14+ years)" },
        { label: "Distance Driven", value: "45.16 km (28.06 mi)" },
        { label: "Status", value: "Resting on Mars" }
      ]
    },
    ua: {
      category: "МАРСОХІД НА ПОВЕРХНІ МАРСА",
      title: "Марсохід Opportunity (MER-B)",
      description: [
        "Здійснивши посадку на Марс у січні 2004 року із запланованим терміном роботи 90 діб, марсохід NASA Opportunity пропрацював майже 15 років і подолав рекордні 45,16 кілометра рівниною Меридіана.",
        "Обґрунтування місії: Opportunity відправили на Марс для пошуку геологічних доказів існування рідкої води в минулому шляхом аналізу гірських порід і схилів кратерів.",
        "Наукове значення: Марсохід знайшов гематитові кульки та глинисті мінерали, які довели, що в давнину на Марсі була прісна вода, придатна для життя. Зв'язок обірвався у 2018 році після глобальної пилової бурі."
      ],
      facts: [
        { label: "Об'єкт дослідження", value: "Марс (Рівнина Меридіана)" },
        { label: "Тривалість місії", value: "2004 – 2018 (понад 14 років)" },
        { label: "Пройдена дистанція", value: "45,16 км" },
        { label: "Статус", value: "Залишився на Марсі" }
      ]
    }
  }
];
