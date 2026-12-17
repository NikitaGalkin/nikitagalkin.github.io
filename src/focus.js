import { copy, projects, skills } from './content.js';

const localized = (ru, en = ru) => ({ ru, en });
const joyride = 'out-of-bounds';
const invaders = 'the-invaders';
const academic = 'academic-work';

export const defaultFocus = 'overview';
export const focusChangeEvent = 'portfolio-focus-change';

const labelsRu = {
  "Feature Ownership": "Ведение фич",
  "Game Development": "Разработка игр",
  "Systems Thinking": "Системное мышление",
  "Development Workflows": "Процессы разработки",
  "Sprint Planning": "Планирование спринтов",
  "Roadmaps": "Дорожные карты",
  "Roadmap Maintenance": "Ведение дорожной карты",
  "Risk Management": "Управление рисками",
  "Capacity Planning": "Планирование загрузки",
  "Capacity-aware Planning": "Планирование с учётом загрузки",
  "Backlog Management": "Ведение бэклога",
  "Project Planning": "Планирование проектов",
  "Requirements Clarification": "Уточнение требований",
  "Task Breakdown": "Декомпозиция задач",
  "Process Improvement": "Улучшение процессов",
  "Gameplay Development": "Разработка механик",
  "System Design": "Проектирование систем",
  "Gameplay Mechanics": "Игровые механики",
  "Prototyping": "Прототипирование",
  "Technical Tools": "Инструменты разработки",
  "Demo Builds": "Демонстрационные сборки",
  "Onboarding": "Онбординг",
  "Change Management (case study)": "Управление изменениями (учебный кейс)",
  "Change Readiness (case study)": "Готовность к изменениям (учебный кейс)",
  "Team Collaboration": "Работа с командой",
  "Level Design Workflows": "Процессы левел-дизайна",
  "Level Design Tools": "Инструменты левел-дизайна",
  "Interactive Systems": "Интерактивные системы",
};

const productionPractices = [
  'Sprint Planning', 'Roadmap Maintenance', 'Backlog Management', 'Capacity-aware Planning',
  'Risk Management', 'Task Breakdown',
];
const planningFirst = ['planning', 'capacity', 'engagement'];

export const focusModes = {
  overview: {
    label: localized("Общее", "Overview"),
    headline: localized("Координатор и разработчик UE5", "Game Coordinator & UE5 Developer"),
    intro: localized(
      "Разрабатываю интерактивные системы на Unreal Engine 5 и отвечаю за отдельные функции от уточнения требований до рабочей сборки. В собственном игровом проекте совмещаю разработку механик с планированием и организацией командной работы. Особенно интересуюсь созданием продуктов и совершенствованием процессов разработки.",
      "I develop interactive systems in Unreal Engine 5 and own features from requirements clarification to working builds. In my indie game project, I combine gameplay development with planning and team coordination. I am particularly interested in building products and improving how development teams work.",
    ),
    heroTags: ["Feature Ownership", "Unreal Engine 5", "Game Development", "Systems Thinking", "Development Workflows"],
    contact: localized(
      "Меня интересуют игровые и интерактивные продукты, где можно совмещать инженерный опыт, создание функционала и улучшение процессов разработки. Буду рад обсудить сотрудничество.",
      "I am interested in games and interactive products where I can combine engineering experience, feature development, and workflow improvement. I would be happy to discuss opportunities.",
    ),
    skillTags: { production: [...skills.production, ...productionPractices] },
  },
  production: {
    label: localized("Игровое производство", "Production"),
    headline: localized("Координатор производства игр", "Game Production Coordinator"),
    intro: localized(
      "Совмещаю коммерческий опыт разработки на UE5 с практикой организации производства в небольшой инди-команде: планированием спринтов, ведением дорожной карты и работой с рисками и доступностью участников. Хочу развиваться в Game Production под руководством опытных продюсеров и помогать команде превращать идеи в реализуемые планы и рабочие сборки.",
      "I combine professional UE5 development experience with hands-on production coordination in a small indie team, including sprint planning, roadmap maintenance, risk tracking, and capacity-aware planning. I am looking to grow in game production alongside experienced producers and help teams turn ideas into achievable plans and working builds.",
    ),
    heroTags: ["Sprint Planning", "Roadmaps", "Risk Management", "Capacity Planning", "Jira / Confluence", "Feature Ownership"],
    contact: localized(
      "Ищу возможность развиваться в Game Production, работать с опытными продюсерами и помогать команде планировать и организовывать разработку игр.",
      "I am looking for an opportunity to grow in game production, work alongside experienced producers, and help a team plan and coordinate game development.",
    ),
    summaries: {
      [joyride]: localized(
        "Организация производства в инди-команде: планирование спринтов, дорожная карта, риски, загрузка участников и разработка игровых подсистем.",
        "Indie game production coordination: sprint planning, roadmap maintenance, risk and capacity management, alongside gameplay development.",
      ),
      [invaders]: localized(
        "Коммерческий опыт ведения фич на UE5, подготовки демонстрационных сборок и онбординга разработчиков.",
        "Professional UE5 feature ownership, demo build preparation, and developer onboarding.",
      ),
      [academic]: localized(
        "Кейс EmbraceIT о внедрении изменений в инженерных командах и исследование интеграции ИИ-инструментов в процессы левел-дизайна.",
        "EmbraceIT, a case study on introducing change in engineering teams, and research on integrating AI-assisted tools into level design workflows.",
      ),
    },
    peopleSkills: [
      localized("Планирование с учётом доступности команды", "Planning around team availability"),
      localized("Регулярный разбор рисков", "Regular risk reviews"),
      localized("Согласование задач с участниками", "Task alignment with team members"),
      localized("Документация и Sprint Review", "Documentation and Sprint Reviews"),
    ],
    projectTags: {
      [joyride]: [['production', ['Sprint Planning', 'Roadmap Maintenance', 'Risk Management', 'Jira', 'Confluence']], ['development', ['Unreal Engine 5']]],
      [invaders]: [['production', ['Feature Ownership', 'Demo Builds', 'Onboarding', 'Jira']], ['development', ['Unreal Engine 5']]],
      [academic]: ['Change Management (case study)', 'Team Collaboration', 'Level Design Workflows'],
    },
    skillOrder: ['production', 'people', 'development'],
    skillTags: { production: [...productionPractices, ...skills.production] },
    caseOrder: {
      [invaders]: ['demo', 'team', 'engineering'],
      [academic]: ['embraceit', 'plugin', 'gameplay', 'web'],
    },
    noteOrder: planningFirst,
    caseLeads: {
      [joyride]: {
        challenge: localized(
          'Производственная задача состояла в том, чтобы наладить предсказуемую работу команды, участники которой могли уделять проекту только свободное время.',
          'The production challenge was to make work predictable for a team contributing in its spare time.',
        ),
        contribution: localized(
          'Связывал дорожную карту со спринтами, декомпозицией задач и доступностью участников. На Sprint Review сверял план с фактическим результатом команды.',
          'I connected the roadmap to sprint plans, task breakdown, and team availability. At Sprint Reviews I compared the plan with what the team delivered.',
        ),
      },
      [academic]: {
        embraceit: localized(
          'В этом учебном кейсе мы прорабатывали, как подготовить инженерную команду к внедрению новых практик.',
          'In this academic case, we explored how to prepare an engineering team to adopt new practices.',
        ),
      },
    },
  },
  management: {
    label: localized("Управление проектами", "Management"),
    headline: localized("Координатор IT-проектов", "Technical Project Coordinator"),
    intro: localized(
      "Имею инженерное образование и коммерческий опыт ведения функционала от требований до рабочей сборки. В инди-проекте занимаюсь декомпозицией задач, планированием и улучшением рабочих процессов. Хочу развиваться в техническом управлении проектами и помогать командам согласовывать приоритеты, зависимости и реалистичный объём работ.",
      "I have a software engineering background and professional experience owning features from requirements to working builds. In an indie project, I work on task breakdown, planning, and process improvement. I am looking to grow in technical project management and help teams align priorities, dependencies, and achievable scope.",
    ),
    heroTags: ["Project Planning", "Requirements Clarification", "Task Breakdown", "Process Improvement", "Risk Management", "Jira / Confluence"],
    contact: localized(
      "Открыт к позициям в техническом управлении проектами, где мой опыт разработки поможет улучшать взаимодействие и организацию работы инженерных команд.",
      "I am open to technical project coordination and management roles where my development background can help improve engineering workflows and collaboration.",
    ),
    summaries: {
      [invaders]: localized(
        "Ведение функционала интерактивного продукта от требований до сборки, ответственность за веб-платформу и взаимодействие с командой.",
        "End-to-end feature ownership for an interactive product, responsibility for its web platform, and team collaboration.",
      ),
      [academic]: localized(
        "EmbraceIT: командный кейс МТС Digital по оценке готовности инженеров к изменениям и планированию внедрения новых практик.",
        "EmbraceIT: an MTS Digital team case study on assessing engineers' readiness for change and planning the adoption of new practices.",
      ),
      [joyride]: localized(
        "Организация работы небольшой команды: декомпозиция, планирование загрузки, управление рисками и улучшение рабочих процессов.",
        "Small-team coordination: task breakdown, capacity planning, risk management, and workflow improvement.",
      ),
    },
    peopleSkills: [
      localized("Уточнение требований и приоритетов", "Requirements and priority alignment"),
      localized("Декомпозиция и ведение задач", "Task breakdown and tracking"),
      localized("Взаимодействие с разработчиками и онбординг", "Developer collaboration and onboarding"),
    ],
    projectOrder: [invaders, academic, joyride],
    projectTags: {
      [joyride]: [['production', ['Task Breakdown', 'Capacity Planning', 'Risk Management', 'Jira']]],
      [invaders]: [['production', ['Feature Ownership', 'Requirements Clarification', 'Jira', 'Confluence']], ['development', ['Unreal Engine 5', 'Angular']]],
      [academic]: ['EmbraceIT', 'Change Readiness (case study)', 'Team Collaboration'],
    },
    skillOrder: ['production', 'people', 'development'],
    skillTitles: { production: localized('Координация проектов', 'Project coordination') },
    skillTags: { production: [...productionPractices, ...skills.production] },
    caseOrder: {
      [invaders]: ['engineering', 'team', 'demo'],
      [academic]: ['embraceit', 'plugin', 'web', 'gameplay'],
    },
    noteOrder: planningFirst,
    caseLeads: {
      [joyride]: {
        challenge: localized(
          'При ограниченном времени команды важно было заранее замечать риски и планировать объём работ, который участники могли выполнить.',
          'With limited team time, the main challenge was identifying risks early and planning a scope the team could deliver.',
        ),
        contribution: localized(
          'Делал планирование прозрачнее. Вёл задачи в Jira, разбивал крупные работы на части и корректировал объём спринта с учётом рисков и загрузки команды.',
          'I made planning more transparent by tracking work in Jira, breaking down larger tasks, and adjusting sprint scope around risks and team capacity.',
        ),
      },
      [academic]: {
        embraceit: localized(
          'В кейсе EmbraceIT команда предложила план поэтапной проверки решения для внедрения изменений в инженерных командах.',
          'In EmbraceIT, the team proposed a staged validation plan for an approach to introducing change in engineering teams.',
        ),
      },
    },
  },
  development: {
    label: localized("Разработка", "Development"),
    headline: localized("Разработчик Unreal Engine 5", "Unreal Engine 5 Developer"),
    intro: localized(
      "Разрабатываю интерактивные системы на UE5 в коммерческом проекте и игровые механики для собственного TPS. Работаю с C++ и Blueprints, уточняю требования, проектирую решения, интегрирую и проверяю функционал в сборках. Особенно интересуют задачи, где можно отвечать за целую систему и влиять на её конечный результат.",
      "I develop interactive systems in UE5 professionally and gameplay mechanics for my own third-person shooter project. I work with C++ and Blueprints, clarify requirements, design solutions, and integrate and validate features in working builds. I am particularly interested in roles with end-to-end feature ownership and meaningful input into the final result.",
    ),
    heroTags: ["Unreal Engine 5", "C++", "Blueprints", "Gameplay Development", "System Design", "Feature Ownership"],
    contact: localized(
      "Интересуют задачи на Unreal Engine 5, особенно интерактивные продукты и игры, где можно отвечать за функционал целиком — от требований до рабочей сборки.",
      "I am interested in Unreal Engine 5 roles, particularly games and interactive products where I can own features from requirements to working builds.",
    ),
    summaries: {
      [invaders]: localized(
        "Коммерческая разработка интерактивных систем на UE5, ведение отдельных фич, инструменты работы с контентом и веб-платформа.",
        "Professional development of interactive UE5 systems, end-to-end feature ownership, content tooling, and a web platform.",
      ),
      [joyride]: localized(
        "Разработка подсистем передвижения и стрельбы для научно-фантастического TPS на Unreal Engine 5.",
        "Development of movement and shooting systems for a sci-fi third-person shooter in Unreal Engine 5.",
      ),
      [academic]: localized(
        "UE5-плагин для левел-дизайна, механики 3D-шутера и прикладная веб- и десктоп-разработка.",
        "A UE5 level design plugin, 3D shooter mechanics, and web and desktop development.",
      ),
    },
    peopleSkills: [
      localized("Ведение фич от требований до сборки", "Feature ownership from requirements to builds"),
      localized("Проверка и демонстрации", "Validation and demos"),
      localized("Онбординг разработчиков", "Developer onboarding"),
    ],
    projectOrder: [invaders, joyride, academic],
    projectTags: {
      [joyride]: [['development', ['Unreal Engine 5', 'C++', 'Blueprints', 'Gameplay Development']]],
      [invaders]: [['development', ['Unreal Engine 5', 'C++', 'Blueprints', 'Angular', 'Feature Ownership']]],
      [academic]: ['Unreal Engine 5', 'C++', 'React', 'C# / WPF'],
    },
    skillOrder: ['development', 'people', 'production'],
    skillTags: {
      development: [
        'Unreal Engine 5', 'C++', 'Blueprints', 'Gameplay Development', 'Interactive Systems',
        'Feature Ownership', 'Technical Tools', 'Git', 'Angular', 'React', 'C# / .NET',
      ],
    },
    caseLeads: {
      [joyride]: {
        contribution: localized(
          'На UE5 работаю с C++ и Blueprints и отвечаю за подсистемы передвижения и стрельбы. Прорабатывал взаимодействие выстрелов с материалами, пробитие, рикошеты и обработку попаданий. Подсистемы находятся в разработке.',
          'I work in UE5 with C++ and Blueprints and own the movement and shooting systems. My work includes shot interactions with materials, penetration, ricochets, and hit handling. The systems are still in development.',
        ),
      },
      [academic]: {
        plugin: localized(
          'Мой технический вклад в плагин сосредоточен на генерации карт внутри редактора UE5.',
          'My engineering contribution to the plugin focused on map generation inside the UE5 editor.',
        ),
      },
    },
  },
  design: {
    label: localized("Геймдизайн", "Design"),
    headline: localized("Разработчик игровых механик", "Gameplay Systems Developer"),
    intro: localized(
      "Мой опыт связан с разработкой игровых механик, систем передвижения и стрельбы, а также инструментов для Unreal Engine 5. Сейчас хочу расширить инженерный опыт в сторону технического геймдизайна: проектирования и прототипирования механик с учётом игрового опыта, их взаимодействия и проверки на практике. Открыт к начальным позициям и обучению в опытной команде.",
      "My background includes developing gameplay mechanics, movement and shooting systems, and tools for Unreal Engine 5. I am looking to build on this engineering experience through technical game design: designing and prototyping mechanics around player experience, exploring system interactions, and validating ideas in practice. I am open to entry-level opportunities and learning from an experienced team.",
    ),
    heroTags: ["Gameplay Mechanics", "Prototyping", "Unreal Engine 5", "Systems Thinking", "Technical Tools"],
    contact: localized(
      "Хочу развиваться в техническом и игровом дизайне, применять свой опыт UE5 для прототипирования механик и учиться у опытной команды. Открыт к начальным позициям.",
      "I am looking to grow in technical and gameplay design, apply my UE5 experience to mechanic prototyping, and learn from an experienced team. I am open to entry-level opportunities.",
    ),
    summaries: {
      [joyride]: localized(
        "Проектирование и прототипирование отдельных механик научно-фантастического TPS: передвижение, стрельба и взаимодействие с материалами.",
        "Designing and prototyping individual mechanics for a sci-fi third-person shooter: movement, shooting, and material interactions.",
      ),
      [academic]: localized(
        "Исследование инструментов для левел-дизайнеров и разработка базовых механик научно-фантастического 3D-шутера.",
        "Research into tools for level designers and development of core mechanics for a sci-fi 3D shooter.",
      ),
      [invaders]: localized(
        "Проектирование и реализация интерактивного функционала на UE5, уточнение требований и разработка инструментов работы с контентом.",
        "Designing and implementing interactive UE5 features, clarifying requirements, and developing content tooling.",
      ),
    },
    peopleSkills: [
      localized("Уточнение требований к механикам и инструментам", "Clarifying requirements for mechanics and tools"),
      localized("Прототипирование и реализация", "Prototyping and implementation"),
      localized("Получение обратной связи в процессе разработки", "Gathering feedback during development"),
    ],
    projectOrder: [joyride, academic, invaders],
    projectTags: {
      [joyride]: [['development', ['Gameplay Mechanics', 'Prototyping', 'Unreal Engine 5', 'Blueprints']]],
      [invaders]: [['development', ['Interactive Systems', 'Technical Tools', 'Unreal Engine 5']]],
      [academic]: ['Level Design Tools', 'Gameplay Mechanics', 'Unreal Engine 5'],
    },
    skillOrder: ['development', 'production', 'people'],
    skillTitles: { development: localized('Игровые механики и инструменты', 'Gameplay & technical tools') },
    skillTags: {
      development: [
        'Gameplay Mechanics', 'Prototyping', 'Unreal Engine 5', 'Blueprints', 'C++',
        'Technical Tools', 'Git', 'Angular', 'React', 'C# / .NET',
      ],
    },
    caseOrder: { [academic]: ['gameplay', 'plugin', 'embraceit', 'web'] },
    caseLeads: {
      [joyride]: {
        contribution: localized(
          'Прорабатываю правила и ограничения механик передвижения и стрельбы, проектирую и прототипирую их на UE5. Среди задач по стрельбе были взаимодействие с материалами, пробитие, рикошеты и обработка попаданий. Механики находятся в разработке.',
          'I explore the rules and constraints of movement and shooting, then design and prototype these mechanics in UE5. The shooting work includes material interactions, penetration, ricochets, and hit handling. The mechanics are still in development.',
        ),
      },
      [academic]: {
        gameplay: localized(
          'В работе над шутером сосредоточился на реализации отдельных игровых механик.',
          'My work on the shooter focused on implementing individual gameplay mechanics.',
        ),
      },
    },
  },
};

export function readFocus(search) {
  const focus = new URLSearchParams(search).get('focus');
  return focus && Object.hasOwn(focusModes, focus) ? focus : defaultFocus;
}

export function tagText(tag) {
  return localized(labelsRu[tag] ?? tag, tag);
}

export function projectOrderFor(mode) {
  return mode.projectOrder ?? projects.map(({ slug }) => slug);
}

export function projectSummaryFor(project, mode) {
  return mode.summaries?.[project.slug] ?? localized(project.ru.summary, project.en.summary);
}

export function skillOrderFor(mode) {
  return mode.skillOrder ?? ['production', 'development', 'people'];
}

export function skillTitleFor(field, mode) {
  return mode.skillTitles?.[field] ?? localized(copy.ru[field], copy.en[field]);
}

export function skillTagsFor(field, mode) {
  return mode.skillTags?.[field] ?? skills[field];
}

export function peopleSkillsFor(mode) {
  return mode.peopleSkills ?? copy.ru.peopleSkills.map((ru, index) => localized(ru, copy.en.peopleSkills[index]));
}

export function projectTagsFor(project, mode, fullStack = false) {
  const selected = mode.projectTags?.[project.slug];
  if (!project.tagGroups) {
    if (!selected) return { tags: project.tags };
    return { tags: fullStack ? [...new Set([...selected, ...project.tags])] : selected };
  }
  if (!selected) return { groups: project.tagGroups };

  const groups = selected.map(([label, tags]) => {
    const base = project.tagGroups.find(group => group.label === label);
    return { label, tags: fullStack ? [...new Set([...tags, ...(base?.tags ?? [])])] : tags };
  });
  if (fullStack) {
    groups.push(...project.tagGroups.filter(group => !groups.some(item => item.label === group.label)));
  }
  return { groups };
}

export function caseSectionOrderFor(project, mode) {
  return mode.caseOrder?.[project.slug] ?? project.ru.sections.map(([id]) => id);
}

export function caseParagraphsFor(project, id, mode) {
  const ru = project.ru.sections.find(([sectionId]) => sectionId === id);
  const en = project.en.sections.find(([sectionId]) => sectionId === id);
  const base = localized(ru[2], en[2]);
  const lead = mode.caseLeads?.[project.slug]?.[id];
  return lead ? [lead, base] : [base];
}
