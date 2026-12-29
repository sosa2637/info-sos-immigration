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
  return <main className="min-h-[80vh] bg-[#f7f7f3] px-5 py-12 sm:px-8 lg:px-12 lg:py-16"><div className="mx-auto max-w-[1380px]">
    <p className="editorial-kicker">{locale === "en" ? "Personal dashboard" : "Espace personnel"}</p>
    <div className="mb-10 mt-3 flex flex-col justify-between gap-4 border-b border-[#e1e6de] pb-8 sm:flex-row sm:items-end"><div><h1 className="editorial-title text-4xl sm:text-5xl">{locale === "en" ? "My mobility projects" : "Mes projets de mobilité"}</h1><p className="mt-3 text-sm text-[#69756e]">{locale === "en" ? "Create and manage your international mobility projects." : "Crée et gère tes projets de mobilité internationale."}</p></div><a href="/dashboard" className="text-xs font-semibold text-[#52675a] underline decoration-[#c6d2c5] underline-offset-4">{locale === "en" ? "Back to dashboard" : "Retour au tableau de bord"}</a></div>
    <ProjectsManager initialProjects={initialProjects} locale={locale} />
  </div></main>;
}
