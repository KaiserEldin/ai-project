import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, Breadcrumbs, Page, buttonStyles } from "../../components/ui";
import {
  CURRENT_USER_ID,
  PRIORITY_LABELS,
  ROLE_LABELS,
  STATUSES,
  formatDate,
  getProject,
  getProjectTasks,
  getRole,
  getUser,
  type Priority,
} from "../../lib/mock-data";

const PRIORITY_TONES = { low: "neutral", medium: "amber", high: "red" } as const satisfies Record<
  Priority,
  "neutral" | "amber" | "red"
>;

export default async function ProjectBoardPage(
  props: PageProps<"/projects/[id]">,
) {
  const { id } = await props.params;
  const project = getProject(id);
  if (!project) notFound();

  const role = getRole(project, CURRENT_USER_ID);
  if (!role) notFound();

  const tasks = getProjectTasks(project.id);

  return (
    <Page>
      <Breadcrumbs
        items={[{ label: "Проєкти", href: "/" }, { label: project.name }]}
      />

      <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight">{project.name}</h1>
          <p className="mt-1 text-zinc-600 dark:text-zinc-400">{project.idea}</p>
          <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-zinc-500">
            <div className="flex gap-1">
              <dt>Дедлайн подачі:</dt>
              <dd>{formatDate(project.deadline)}</dd>
            </div>
            <div className="flex gap-1">
              <dt>Код запрошення:</dt>
              <dd className="font-mono text-zinc-900 dark:text-zinc-100">
                {project.inviteCode}
              </dd>
            </div>
            <div className="flex gap-1">
              <dt>Ваша роль:</dt>
              <dd>{ROLE_LABELS[role]}</dd>
            </div>
          </dl>
        </div>
        {role === "captain" && (
          <Link
            href={`/projects/${project.id}/moderation`}
            className={buttonStyles.secondary}
          >
            Модерація скарг
          </Link>
        )}
      </header>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {STATUSES.map((status) => {
          const columnTasks = tasks.filter((task) => task.status === status.key);
          return (
            <section
              key={status.key}
              aria-labelledby={`column-${status.key}`}
              className="rounded-xl bg-zinc-100 p-3 dark:bg-zinc-900"
            >
              <h2
                id={`column-${status.key}`}
                className="mb-3 flex items-center justify-between px-1 text-sm font-semibold"
              >
                {status.label}
                <span className="font-normal text-zinc-500">{columnTasks.length}</span>
              </h2>
              <ul className="space-y-3">
                {columnTasks.map((task) => (
                  <li key={task.id}>
                    <Link
                      href={`/projects/${project.id}/tasks/${task.id}`}
                      className="block rounded-lg border border-zinc-200 bg-white p-3 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-600"
                    >
                      <p className="text-sm font-medium">{task.title}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <Badge tone={PRIORITY_TONES[task.priority]}>
                          {PRIORITY_LABELS[task.priority]}
                        </Badge>
                        <span className="text-xs text-zinc-500">
                          {formatDate(task.deadline)}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-zinc-500">
                        {getUser(task.assigneeId)?.name ?? "Не призначено"}
                      </p>
                    </Link>
                  </li>
                ))}
                {columnTasks.length === 0 && (
                  <li className="px-1 text-sm text-zinc-500">Немає завдань</li>
                )}
              </ul>
            </section>
          );
        })}
      </div>
    </Page>
  );
}
