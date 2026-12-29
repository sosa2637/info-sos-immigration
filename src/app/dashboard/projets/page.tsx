import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/../auth";
import { prisma } from "@/lib/prisma";
import { getLocale } from "@/lib/i18n";
import { ProjectsManager } from "@/components/projects/ProjectsManager";

export default async function ProjectsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/connexion");
  const locale = getLocale((await cookies()).get("locale")?.value);
  const projects = await prisma.mobilityProject.findMany({
    where: { userId: session.user.id },
    include: { tasks: { select: { id: true } } },
    orderBy: { updatedAt: "desc" },
  });
  const initialProjects = projects.map((project) => ({
    ...project,
    targetDepartureAt: project.targetDepartureAt?.toISOString() ?? null,
  }));
  return <main className="min-h-[75vh] bg-slate-50 px-4 py-12"><div className="mx-auto max-w-6xl">
    <p className="text-sm font-semibold uppercase tracking-wider text-amber-600">{locale === "en" ? "Personal dashboard" : "Espace personnel"}</p>
    <div className="mb-8 mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><h1 className="text-3xl font-bold text-slate-950">{locale === "en" ? "My mobility projects" : "Mes projets de mobilité"}</h1><p className="mt-2 text-slate-600">{locale === "en" ? "Create and manage your international mobility projects." : "Crée et gère tes projets de mobilité internationale."}</p></div><a href="/dashboard" className="text-sm font-semibold text-slate-700 underline">{locale === "en" ? "Back to dashboard" : "Retour au tableau de bord"}</a></div>
    <ProjectsManager initialProjects={initialProjects} locale={locale} />
  </div></main>;
}
