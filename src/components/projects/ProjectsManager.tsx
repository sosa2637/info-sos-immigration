"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type Project = {
  id: string; title: string; originCountry: string; destinationCountry: string; projectType: string;
  status: string; targetDepartureAt: string | null; notes: string | null; tasks: { id: string }[];
};

export function ProjectsManager({ initialProjects, locale }: { initialProjects: Project[]; locale: "fr" | "en" }) {
  const [projects, setProjects] = useState(initialProjects);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const en = locale === "en";
  const labels = {
    title: en ? "Project name" : "Nom du projet", origin: en ? "Country of origin" : "Pays d’origine",
    destination: en ? "Destination country" : "Pays de destination", type: en ? "Mobility type" : "Type de mobilité",
    date: en ? "Target departure date (optional)" : "Date de départ envisagée (facultatif)",
    notes: en ? "Notes (optional)" : "Notes (facultatif)", create: en ? "Create project" : "Créer le projet",
    loading: en ? "Saving…" : "Enregistrement…", empty: en ? "No projects yet. Create your first project above." : "Aucun projet pour le moment. Crée ton premier projet ci-dessus.",
    delete: en ? "Delete" : "Supprimer", confirm: en ? "Delete this project permanently?" : "Supprimer définitivement ce projet ?",
    status: en ? "Status" : "Statut", edit: en ? "Save changes" : "Enregistrer les modifications",
  };
  const typeLabels: Record<string,string> = en
    ? { STUDY: "Study", WORK: "Work", VISIT: "Visit", FAMILY: "Family", SETTLEMENT: "Settlement", OTHER: "Other" }
    : { STUDY: "Études", WORK: "Travail", VISIT: "Visite", FAMILY: "Famille", SETTLEMENT: "Installation", OTHER: "Autre" };
  const statusLabels: Record<string,string> = en
    ? { DRAFT: "Draft", ACTIVE: "Active", PAUSED: "Paused", COMPLETED: "Completed", ARCHIVED: "Archived" }
    : { DRAFT: "Brouillon", ACTIVE: "En cours", PAUSED: "En pause", COMPLETED: "Terminé", ARCHIVED: "Archivé" };

  async function createProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const response = await fetch("/api/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || (en ? "Could not create project." : "Création impossible."));
      setProjects((current) => [{ ...result.project, tasks: [] }, ...current]);
      event.currentTarget.reset();
      router.refresh();
    } catch (e) { setError(e instanceof Error ? e.message : (en ? "An error occurred." : "Une erreur est survenue.")); }
    finally { setBusy(false); }
  }

  async function updateProject(id: string, patch: Record<string, string>) {
    setError("");
    const response = await fetch(`/api/projects/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(patch) });
    const result = await response.json();
    if (!response.ok) { setError(result.error || (en ? "Update failed." : "Modification impossible.")); return; }
    setProjects((current) => current.map((project) => project.id === id ? { ...project, ...result.project } : project));
  }

  async function deleteProject(id: string) {
    if (!window.confirm(labels.confirm)) return;
    const response = await fetch(`/api/projects/${id}`, { method: "DELETE" });
    if (!response.ok) { setError(en ? "Could not delete this project." : "Suppression impossible."); return; }
    setProjects((current) => current.filter((project) => project.id !== id));
    router.refresh();
  }

  return <div className="space-y-8">
    <form onSubmit={createProject} className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:grid-cols-2">
      <label className="text-sm font-medium text-slate-700 sm:col-span-2">{labels.title}<input name="title" required minLength={3} maxLength={120} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" placeholder={en ? "e.g. Master's studies in France" : "Ex. : Études en France"} /></label>
      <label className="text-sm font-medium text-slate-700">{labels.origin}<input name="originCountry" required minLength={2} maxLength={80} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" /></label>
      <label className="text-sm font-medium text-slate-700">{labels.destination}<input name="destinationCountry" required minLength={2} maxLength={80} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" /></label>
      <label className="text-sm font-medium text-slate-700">{labels.type}<select name="projectType" required className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2">{Object.entries(typeLabels).map(([value,label]) => <option key={value} value={value}>{label}</option>)}</select></label>
      <label className="text-sm font-medium text-slate-700">{labels.date}<input name="targetDepartureAt" type="date" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" /></label>
      <label className="text-sm font-medium text-slate-700 sm:col-span-2">{labels.notes}<textarea name="notes" rows={3} maxLength={4000} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" /></label>
      {error && <p role="alert" className="text-sm text-red-600 sm:col-span-2">{error}</p>}
      <div className="sm:col-span-2"><button disabled={busy} className="rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white disabled:opacity-60">{busy ? labels.loading : labels.create}</button></div>
    </form>

    <div className="grid gap-4 md:grid-cols-2">
      {projects.length === 0 ? <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 md:col-span-2">{labels.empty}</p> : projects.map((project) => <article key={project.id} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-start justify-between gap-3"><div><h3 className="font-semibold text-slate-950">{project.title}</h3><p className="mt-1 text-sm text-slate-600">{project.originCountry} → {project.destinationCountry}</p></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">{typeLabels[project.projectType] || project.projectType}</span></div>
        <label className="block text-sm text-slate-600">{labels.status}<select value={project.status} onChange={(event) => updateProject(project.id, { status: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2">{Object.entries(statusLabels).map(([value,label]) => <option key={value} value={value}>{label}</option>)}</select></label>
        {project.targetDepartureAt && <p className="text-sm text-slate-600">{en ? "Target date:" : "Départ envisagé :"} {new Date(project.targetDepartureAt).toLocaleDateString(en ? "en-GB" : "fr-FR")}</p>}
        {project.notes && <p className="whitespace-pre-wrap text-sm text-slate-600">{project.notes}</p>}
        <div className="flex items-center justify-between border-t border-slate-100 pt-3"><span className="text-xs text-slate-500">{project.tasks?.length || 0} {en ? "task(s)" : "tâche(s)"}</span><button type="button" onClick={() => deleteProject(project.id)} className="text-sm font-semibold text-red-600 hover:text-red-800">{labels.delete}</button></div>
      </article>)}
    </div>
  </div>;
}
