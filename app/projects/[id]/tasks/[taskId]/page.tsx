import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Badge,
  Breadcrumbs,
  Button,
  Page,
  inputStyles,
} from "../../../../components/ui";
import {
  CURRENT_USER_ID,
  PRIORITY_LABELS,
  STATUSES,
  formatDate,
  formatDateTime,
  getProject,
  getRole,
  getTask,
  getTaskComments,
  getUser,
} from "../../../../lib/mock-data";

export default async function TaskPage(
  props: PageProps<"/projects/[id]/tasks/[taskId]">,
) {
  const { id, taskId } = await props.params;
  const project = getProject(id);
  if (!project) notFound();
  const role = getRole(project, CURRENT_USER_ID);
  if (!role) notFound();
  const task = getTask(project.id, taskId);
  if (!task) notFound();

  const statusLabel = STATUSES.find((s) => s.key === task.status)?.label;
  const canManage = role === "captain" || task.authorId === CURRENT_USER_ID;
  const comments = getTaskComments(task.id);

  return (
    <Page>
      <Breadcrumbs
        items={[
          { label: "Проєкти", href: "/" },
          { label: project.name, href: `/projects/${project.id}` },
          { label: task.title },
        ]}
      />

      <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <Badge tone="blue">{statusLabel}</Badge>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">{task.title}</h1>
        </div>
        {canManage && (
          <div className="flex gap-2">
            <Button>Редагувати</Button>
            <Button variant="danger">Видалити</Button>
          </div>
        )}
      </header>

      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-8">
          <section aria-labelledby="description-heading">
            <h2 id="description-heading" className="mb-2 text-xl font-semibold">
              Опис
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300">{task.description}</p>
          </section>

          <section aria-labelledby="comments-heading">
            <h2 id="comments-heading" className="mb-4 text-xl font-semibold">
              Коментарі ({comments.length})
            </h2>
            <ul className="space-y-4">
              {comments.map((comment) => (
                <li
                  key={comment.id}
                  className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <p>
                      <span className="font-medium">
                        {getUser(comment.authorId)?.name}
                      </span>{" "}
                      <span className="text-zinc-500">
                        · {formatDateTime(comment.createdAt)}
                      </span>
                    </p>
                    {comment.complaint ? (
                      <Badge tone="red">Скаргу подано</Badge>
                    ) : (
                      comment.authorId !== CURRENT_USER_ID && (
                        <Button className="px-2 py-1 text-xs">Поскаржитися</Button>
                      )
                    )}
                  </div>
                  <p className="mt-2 text-zinc-700 dark:text-zinc-300">{comment.text}</p>
                </li>
              ))}
              {comments.length === 0 && (
                <li className="text-sm text-zinc-500">Коментарів поки немає.</li>
              )}
            </ul>

            <div className="mt-6 space-y-2">
              <label htmlFor="new-comment" className="text-sm font-medium">
                Новий коментар
              </label>
              <textarea
                id="new-comment"
                name="text"
                rows={3}
                placeholder="Напишіть коментар…"
                className={inputStyles}
              />
              <Button variant="primary">Надіслати</Button>
            </div>
          </section>
        </div>

        <aside aria-label="Деталі завдання">
          <dl className="space-y-3 rounded-xl bg-zinc-100 p-4 text-sm dark:bg-zinc-900">
            <div>
              <dt className="text-zinc-500">Пріоритет</dt>
              <dd>{PRIORITY_LABELS[task.priority]}</dd>
            </div>
            <div>
              <dt className="text-zinc-500">Дедлайн</dt>
              <dd>{formatDate(task.deadline)}</dd>
            </div>
            <div>
              <dt className="text-zinc-500">Автор</dt>
              <dd>{getUser(task.authorId)?.name}</dd>
            </div>
            <div>
              <dt className="text-zinc-500">Відповідальний</dt>
              <dd>{getUser(task.assigneeId)?.name ?? "Не призначено"}</dd>
            </div>
          </dl>
          <Link
            href={`/projects/${project.id}`}
            className="mt-4 inline-block text-sm text-zinc-600 hover:underline dark:text-zinc-400"
          >
            ← До дошки проєкту
          </Link>
        </aside>
      </div>
    </Page>
  );
}
