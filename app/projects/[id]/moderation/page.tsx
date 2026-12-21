import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, Breadcrumbs, Button, Page } from "../../../components/ui";
import {
  CURRENT_USER_ID,
  formatDateTime,
  getFlaggedComments,
  getProject,
  getProjectTasks,
  getRole,
  getUser,
} from "../../../lib/mock-data";

export default async function ModerationPage(
  props: PageProps<"/projects/[id]/moderation">,
) {
  const { id } = await props.params;
  const project = getProject(id);
  if (!project) notFound();
  const role = getRole(project, CURRENT_USER_ID);
  if (!role) notFound();

  const breadcrumbs = (
    <Breadcrumbs
      items={[
        { label: "Проєкти", href: "/" },
        { label: project.name, href: `/projects/${project.id}` },
        { label: "Модерація" },
      ]}
    />
  );

  if (role !== "captain") {
    return (
      <Page>
        {breadcrumbs}
        <h1 className="text-3xl font-semibold tracking-tight">Модерація скарг</h1>
        <p role="alert" className="mt-4 text-zinc-600 dark:text-zinc-400">
          Ця сторінка доступна лише капітану команди.
        </p>
      </Page>
    );
  }

  const tasks = getProjectTasks(project.id);
  const flagged = getFlaggedComments(project.id);

  return (
    <Page>
      {breadcrumbs}
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Модерація скарг</h1>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">
          Коментарі, на які подано скарги: {flagged.length}
        </p>
      </header>

      <ul className="space-y-4">
        {flagged.map((comment) => {
          const task = tasks.find((t) => t.id === comment.taskId);
          return (
            <li
              key={comment.id}
              className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <p className="text-zinc-500">
                  Завдання:{" "}
                  {task && (
                    <Link
                      href={`/projects/${project.id}/tasks/${task.id}`}
                      className="text-zinc-900 hover:underline dark:text-zinc-100"
                    >
                      {task.title}
                    </Link>
                  )}
                </p>
                <Badge tone="red">{comment.complaint?.reason}</Badge>
              </div>

              <blockquote className="mt-3 border-l-2 border-zinc-300 pl-3 text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">
                {comment.text}
              </blockquote>
              <p className="mt-2 text-xs text-zinc-500">
                Автор: {getUser(comment.authorId)?.name} ·{" "}
                {formatDateTime(comment.createdAt)} · Скарга від:{" "}
                {getUser(comment.complaint?.complainantId ?? null)?.name}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <Button>Приховати</Button>
                <Button variant="danger">Видалити</Button>
                <Button>Відхилити скаргу</Button>
              </div>
            </li>
          );
        })}
        {flagged.length === 0 && (
          <li className="text-zinc-500">Активних скарг немає.</li>
        )}
      </ul>
    </Page>
  );
}
