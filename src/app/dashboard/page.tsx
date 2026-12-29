import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/../auth";
import { prisma } from "@/lib/prisma";
import { getLocale } from "@/lib/i18n";
import { FolderKanban } from "lucide-react";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/connexion");
  const locale = getLocale((await cookies()).get("locale")?.value);
  const en = locale === "en";
  const [projects, user] = await Promise.all([
    prisma.mobilityProject.findMany({ where: { userId: session.user.id }, include: { tasks: { select: { id: true, status: true } } }, orderBy: { updatedAt: "desc" } }),
    prisma.user.findUnique({ where: { id: session.user.id }, select: { name: true, email: true } }),
  ]);
  const totalTasks = projects.reduce((sum, project) => sum + project.tasks.length, 0);
  const doneTasks = projects.reduce((sum, project) => sum + project.tasks.filter((task) => task.status === "DONE").length, 0);
  return <main className="min-h-[75vh] bg-slate-50 px-4 py-12"><div className="mx-auto max-w-6xl">
    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center"><div><p className="text-sm font-semibold uppercase tracking-wider text-amber-600">{en ? "Personal dashboard" : "Espace personnel"}</p><h1 className="mt-2 text-3xl font-bold text-slate-950">{en ? "Welcome" : "Bonjour"}{user?.name ? `, ${user.name}` : ""} 👋</h1><p className="mt-2 text-slate-600">{en ? "Track the progress of your mobility projects here." : "Retrouve ici l’état d’avancement de tes projets de mobilité."}</p></div><form action={async () => { "use server"; await signOut({ redirectTo: "/" }); }}><button className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">{en ? "Log out" : "Se déconnecter"}</button></form></div>
    <div className="mt-8 grid gap-4 sm:grid-cols-3"><Stat label={en ? "My projects" : "Mes projets"} value={projects.length} /><Stat label={en ? "Tasks saved" : "Tâches enregistrées"} value={totalTasks} /><Stat label={en ? "Tasks completed" : "Tâches terminées"} value={doneTasks} /></div>
    <section className="mt-10"><div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><div><h2 className="text-xl font-bold text-slate-950">{en ? "My projects" : "Mes projets"}</h2><span className="text-sm text-slate-500">{user?.email}</span></div><Link href="/dashboard/projets" className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"><FolderKanban size={16} />{en ? "Manage projects" : "Gérer mes projets"}</Link></div>
      {projects.length === 0 ? <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center"><div className="text-4xl">🧭</div><h3 className="mt-4 text-lg font-semibold text-slate-900">{en ? "Your first project starts here" : "Ton premier projet commence ici"}</h3><p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">{en ? "Your space is ready. Project creation and detailed tracking are the next step." : "Ton espace est prêt. La création et le suivi détaillé des projets arrivent dans la prochaine étape."}</p><Link href="/destinations" className="mt-5 inline-flex rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white">{en ? "Explore destinations" : "Explorer les destinations"}</Link></div> : <div className="mt-4 grid gap-4 md:grid-cols-2">{projects.map((project) => <article key={project.id} className="rounded-xl border border-slate-200 bg-white p-5"><div className="flex items-start justify-between gap-3"><h3 className="font-semibold text-slate-950">{project.title}</h3><span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">{project.status}</span></div><p className="mt-2 text-sm text-slate-600">{project.originCountry} → {project.destinationCountry}</p><p className="mt-4 text-xs text-slate-500">{project.tasks.length} {en ? "task(s)" : "tâche(s)"}</p></article>)}</div>}
    </section></div></main>;
}
function Stat({ label, value }: { label: string; value: number }) { return <div className="rounded-xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">{label}</p><p className="mt-2 text-3xl font-bold text-slate-950">{value}</p></div>; }
