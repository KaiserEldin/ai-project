import Link from "next/link";
import { Badge, Button, Page, inputStyles } from "./components/ui";
import {
  CURRENT_USER_ID,
  ROLE_LABELS,
  formatDate,
  getProjectTasks,
  getRole,
  getUser,
  getUserProjects,
} from "./lib/mock-data";

export default function Home() {
  const user = getUser(CURRENT_USER_ID);
  const myProjects = getUserProjects(CURRENT_USER_ID);

  return (
    <Page>
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">
          Командний планер хакатону
        </h1>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">
          Ви увійшли як {user?.name}
        </p>
      </header>

      <section aria-labelledby="projects-heading" className="mb-10">
        <h2 id="projects-heading" className="mb-4 text-xl font-semibold">
          Мої проєкти
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {myProjects.map((project) => {
            const role = getRole(project, CURRENT_USER_ID);
            return (
              <li key={project.id}>
                <Link
                  href={`/projects/${project.id}`}
                  className="block rounded-xl border border-zinc-200 p-5 transition hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-medium">{project.name}</h3>
                    {role && (
                      <Badge tone={role === "captain" ? "blue" : "neutral"}>
                        {ROLE_LABELS[role]}
                      </Badge>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {project.idea}
                  </p>
                  <p className="mt-4 text-xs text-zinc-500">
                    Завдань: {getProjectTasks(project.id).length} · Дедлайн подачі:{" "}
                    {formatDate(project.deadline)}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="join-heading" className="max-w-md">
        <h2 id="join-heading" className="mb-2 text-xl font-semibold">
          Приєднатися за кодом
        </h2>
        <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">
          Введіть код запрошення від капітана команди.
        </p>
        <div className="flex gap-2">
          <label htmlFor="invite-code" className="sr-only">
            Код запрошення
          </label>
          <input
            id="invite-code"
            name="code"
            type="text"
            placeholder="Наприклад, ECO-4F7K"
            className={inputStyles}
          />
          <Button variant="primary">Приєднатися</Button>
        </div>
      </section>
    </Page>
  );
}
