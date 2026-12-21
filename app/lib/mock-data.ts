export type Role = "captain" | "member";
export type TaskStatus = "idea" | "in-progress" | "review" | "done";
export type Priority = "low" | "medium" | "high";

export type User = { id: string; name: string; email: string };

export type Project = {
  id: string;
  name: string;
  idea: string;
  deadline: string;
  inviteCode: string;
  captainId: string;
  memberIds: string[];
};

export type Task = {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  deadline: string;
  authorId: string;
  assigneeId: string | null;
};

export type Comment = {
  id: string;
  taskId: string;
  authorId: string;
  text: string;
  createdAt: string;
  complaint?: { reason: string; complainantId: string };
};

export const STATUSES: { key: TaskStatus; label: string }[] = [
  { key: "idea", label: "Ідея" },
  { key: "in-progress", label: "У роботі" },
  { key: "review", label: "Перевірка" },
  { key: "done", label: "Готово" },
];

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: "Низький",
  medium: "Середній",
  high: "Високий",
};

export const ROLE_LABELS: Record<Role, string> = {
  captain: "Капітан",
  member: "Учасник",
};

// Поточний користувач (захардкоджено до появи автентифікації).
export const CURRENT_USER_ID = "u1";

export const users: User[] = [
  { id: "u1", name: "Олена Коваленко", email: "olena.kovalenko@example.com" },
  { id: "u2", name: "Андрій Шевченко", email: "andrii.shevchenko@example.com" },
  { id: "u3", name: "Марія Бондаренко", email: "maria.bondarenko@example.com" },
  { id: "u4", name: "Ігор Мельник", email: "ihor.melnyk@example.com" },
];

export const projects: Project[] = [
  {
    id: "p1",
    name: "EcoTrack",
    idea: "Застосунок для відстеження особистого вуглецевого сліду студентів.",
    deadline: "2027-01-20",
    inviteCode: "ECO-4F7K",
    captainId: "u1",
    memberIds: ["u1", "u2", "u3"],
  },
  {
    id: "p2",
    name: "StudyBuddy",
    idea: "Платформа пошуку напарників для спільного навчання.",
    deadline: "2027-02-03",
    inviteCode: "STD-9M2Q",
    captainId: "u4",
    memberIds: ["u4", "u1"],
  },
];

export const tasks: Task[] = [
  { id: "t1", projectId: "p1", title: "Дослідити відкриті набори даних про викиди", description: "Знайти 2–3 відкриті джерела з коефіцієнтами викидів для транспорту та харчування.", status: "idea", priority: "low", deadline: "2027-01-08", authorId: "u1", assigneeId: "u3" },
  { id: "t2", projectId: "p1", title: "Придумати гейміфікацію для щоденних цілей", description: "Серії днів, рівні та бейджі. Потрібно обрати 1–2 механіки для MVP.", status: "idea", priority: "medium", deadline: "2027-01-10", authorId: "u2", assigneeId: null },
  { id: "t3", projectId: "p1", title: "Макет головного екрана", description: "Підготувати макет у Figma: підсумок за тиждень, швидке додавання активності, цілі.", status: "in-progress", priority: "high", deadline: "2027-01-06", authorId: "u1", assigneeId: "u2" },
  { id: "t4", projectId: "p1", title: "Налаштувати Supabase та схему БД", description: "Таблиці користувачів, проєктів, завдань і коментарів; базові політики доступу.", status: "in-progress", priority: "high", deadline: "2027-01-07", authorId: "u1", assigneeId: "u1" },
  { id: "t5", projectId: "p1", title: "Форма реєстрації та вхід", description: "Екрани входу й реєстрації з валідацією полів та повідомленнями про помилки.", status: "review", priority: "medium", deadline: "2027-01-09", authorId: "u3", assigneeId: "u3" },
  { id: "t6", projectId: "p1", title: "Обрати назву та стек проєкту", description: "Узгодити назву команди, Next.js + Supabase, домовитися про правила гілок.", status: "done", priority: "low", deadline: "2026-12-20", authorId: "u1", assigneeId: "u1" },
  { id: "t7", projectId: "p1", title: "Налаштувати репозиторій і CI", description: "Репозиторій, шаблон PR, запуск тестів і збірки на кожен пуш.", status: "done", priority: "medium", deadline: "2026-12-22", authorId: "u2", assigneeId: "u2" },
  { id: "t8", projectId: "p2", title: "Опис користувацьких сценаріїв", description: "Описати 3–5 сценаріїв: пошук напарника, запрошення, спільна сесія.", status: "idea", priority: "medium", deadline: "2027-01-15", authorId: "u4", assigneeId: "u4" },
  { id: "t9", projectId: "p2", title: "Прототип пошуку напарників", description: "Список профілів із фільтрами за предметом і доступним часом.", status: "in-progress", priority: "high", deadline: "2027-01-25", authorId: "u4", assigneeId: "u1" },
  { id: "t10", projectId: "p2", title: "Профіль користувача", description: "Сторінка профілю з предметами, рівнем і графіком зайнятості.", status: "review", priority: "low", deadline: "2027-01-30", authorId: "u4", assigneeId: "u4" },
];

export const comments: Comment[] = [
  { id: "c1", taskId: "t3", authorId: "u1", text: "Додала чернетку в Figma, перегляньте, будь ласка.", createdAt: "2026-12-18T10:15:00Z" },
  { id: "c2", taskId: "t3", authorId: "u2", text: "Дякую! Кнопку «Додати ціль» варто зробити помітнішою.", createdAt: "2026-12-18T12:40:00Z" },
  { id: "c3", taskId: "t3", authorId: "u3", text: "Нічого в цьому макеті не працює, робота марна.", createdAt: "2026-12-19T09:05:00Z", complaint: { reason: "Образливий тон", complainantId: "u1" } },
  { id: "c4", taskId: "t4", authorId: "u1", text: "Схему таблиць описала в docs/spec.md.", createdAt: "2026-12-19T14:30:00Z" },
  { id: "c5", taskId: "t4", authorId: "u2", text: "Не забудьмо політики доступу для коментарів.", createdAt: "2026-12-19T15:10:00Z" },
  { id: "c6", taskId: "t5", authorId: "u3", text: "Готово до перевірки, тести проходять.", createdAt: "2026-12-20T08:45:00Z" },
  { id: "c7", taskId: "t5", authorId: "u2", text: "Перейдіть за посиланням у профілі, щоб виграти приз!", createdAt: "2026-12-20T09:20:00Z", complaint: { reason: "Спам", complainantId: "u3" } },
  { id: "c8", taskId: "t9", authorId: "u4", text: "Беру на себе бекенд, фронтенд за тобою.", createdAt: "2026-12-20T11:00:00Z" },
];

export function getUser(id: string | null): User | undefined {
  return users.find((u) => u.id === id);
}

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

export function getUserProjects(userId: string): Project[] {
  return projects.filter((p) => p.memberIds.includes(userId));
}

export function getRole(project: Project, userId: string): Role | null {
  if (project.captainId === userId) return "captain";
  return project.memberIds.includes(userId) ? "member" : null;
}

export function getProjectTasks(projectId: string): Task[] {
  return tasks.filter((t) => t.projectId === projectId);
}

export function getTask(projectId: string, taskId: string): Task | undefined {
  return tasks.find((t) => t.id === taskId && t.projectId === projectId);
}

export function getTaskComments(taskId: string): Comment[] {
  return comments.filter((c) => c.taskId === taskId);
}

export function getFlaggedComments(projectId: string): Comment[] {
  const taskIds = new Set(getProjectTasks(projectId).map((t) => t.id));
  return comments.filter((c) => c.complaint && taskIds.has(c.taskId));
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("uk-UA", {
    timeZone: "UTC",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString("uk-UA", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}
