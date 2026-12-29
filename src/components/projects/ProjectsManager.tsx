"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, CalendarDays, Check, Compass, Plus, Trash2 } from "lucide-react";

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
    date: en ? "Expected departure" : "Départ envisagé",
    notes: en ? "A note for your journey (optional)" : "Une note pour votre parcours (facultatif)",
    create: en ? "Create this project" : "Créer ce projet", loading: en ? "Saving…" : "Enregistrement…",
    empty: en ? "Your next chapter starts with a project." : "Votre prochain chapitre commence par un projet.",
    emptyBody: en ? "Bring your destination, timeline and next steps together in one place." : "Réunissez votre destination, votre calendrier et vos prochaines étapes au même endroit.",
    delete: en ? "Delete project" : "Supprimer le projet", confirm: en ? "Delete this project permanently?" : "Supprimer définitivement ce projet ?",
    status: en ? "Project status" : "Statut du projet", count: en ? "tasks" : "tâches",
  };
  const typeLabels: Record<string,string> = en
    ? { STUDY: "Study", WORK: "Work", VISIT: "Visit", FAMILY: "Family", SETTLEMENT: "Relocation", OTHER: "Other" }
    : { STUDY: "Études", WORK: "Travail", VISIT: "Visite", FAMILY: "Famille", SETTLEMENT: "Installation", OTHER: "Autre" };
  const statusLabels: Record<string,string> = en
    ? { DRAFT: "Draft", ACTIVE: "In progress", PAUSED: "Paused", COMPLETED: "Completed", ARCHIVED: "Archived" }
    : { DRAFT: "Brouillon", ACTIVE: "En cours", PAUSED: "En pause", COMPLETED: "Terminé", ARCHIVED: "Archivé" };

  async function createProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const formElement = event.currentTarget; setBusy(true); setError("");
    const payload = Object.fromEntries(new FormData(formElement).entries());
    try {
      const response = await fetch("/api/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || (en ? "Could not create project." : "Création impossible."));
      setProjects((current) => [{ ...result.project, tasks: [] }, ...current]);
      formElement.reset(); router.refresh();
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
    setProjects((current) => current.filter((project) => project.id !== id)); router.refresh();
  }

  return <div className="grid gap-10 lg:grid-cols-[.82fr_1.18fr] lg:items-start">
    <section className="surface-card p-6 sm:p-8"><div className="mb-7 flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-xl bg-[#eaf0e9] text-[#45634f]"><Plus size={18}/></span><div><p className="editorial-kicker">{en?"Start a new journey":"Nouveau parcours"}</p><h2 className="mt-1 font-heading text-xl font-semibold text-[#20392f]">{en?"Create a project":"Créer un projet"}</h2></div></div>
      <form onSubmit={createProject} className="space-y-5">
        <label className="block"><span className="field-label">{labels.title}</span><input name="title" required minLength={3} maxLength={120} className="field-control" placeholder={en ? "e.g. Master's studies in France" : "Ex. : Études en France"} /></label>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2"><label className="block"><span className="field-label">{labels.origin}</span><input name="originCountry" required minLength={2} maxLength={80} className="field-control" placeholder={en?"Your country":"Votre pays"} /></label><label className="block"><span className="field-label">{labels.destination}</span><input name="destinationCountry" required minLength={2} maxLength={80} className="field-control" placeholder={en?"Where to?":"Destination"} /></label></div>
        <label className="block"><span className="field-label">{labels.type}</span><select name="projectType" required className="field-control">{Object.entries(typeLabels).map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></label>
        <label className="block"><span className="field-label">{labels.date}</span><span className="relative block"><CalendarDays className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8b998e]" size={16}/><input name="targetDepartureAt" type="date" className="field-control pl-11"/></span></label>
        <label className="block"><span className="field-label">{labels.notes}</span><textarea name="notes" rows={3} maxLength={4000} className="field-control resize-y" placeholder={en?"What would you like to keep in mind?":"Ce que vous souhaitez garder en tête…"}/></label>
        {error && <p role="alert" className="rounded-xl bg-[#fbefed] px-4 py-3 text-xs text-[#a0443c]">{error}</p>}
        <button disabled={busy} className="button-primary w-full">{busy?labels.loading:labels.create}<ArrowUpRight size={16}/></button>
      </form>
    </section>
    <section><div className="mb-5 flex items-end justify-between"><div><p className="editorial-kicker">{en?"Your overview":"Votre aperçu"}</p><h2 className="editorial-title mt-2 text-3xl">{en?"Your projects":"Vos projets"}</h2></div><span className="text-xs text-[#89958b]">{String(projects.length).padStart(2,"0")} {en?"projects":"projets"}</span></div>
      {projects.length===0?<div className="surface-card px-6 py-14 text-center"><div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[#edf2eb] text-[#52705d]"><Compass size={21}/></div><h3 className="editorial-title mt-5 text-xl">{labels.empty}</h3><p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-[#77847a]">{labels.emptyBody}</p></div>:<div className="space-y-4">{projects.map((project,index)=><article key={project.id} className="surface-card p-5 transition hover:shadow-[0_18px_48px_rgba(23,37,31,0.07)] sm:p-6"><div className="flex items-start justify-between gap-3"><div><p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#a88b67]">{en?"Journey":"Parcours"} / {String(index+1).padStart(2,"0")}</p><h3 className="mt-2 font-heading text-lg font-semibold text-[#20392f]">{project.title}</h3><p className="mt-1.5 text-xs text-[#7b887e]">{project.originCountry}<span className="mx-2 text-[#b49a78]">→</span>{project.destinationCountry}</p></div><span className="rounded-full bg-[#edf2eb] px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[#496653]">{typeLabels[project.projectType]||project.projectType}</span></div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2"><label className="block"><span className="field-label">{labels.status}</span><select value={project.status} onChange={(event)=>updateProject(project.id,{status:event.target.value})} className="field-control py-2.5 text-xs">{Object.entries(statusLabels).map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></label><div className="flex flex-col justify-end"><span className="field-label">{en?"Expected departure":"Départ envisagé"}</span><p className="flex items-center gap-2 pb-3 text-xs text-[#64736a]"><CalendarDays size={14}/>{project.targetDepartureAt?new Date(project.targetDepartureAt).toLocaleDateString(en?"en-GB":"fr-FR"):(en?"Not set":"Non défini")}</p></div></div>
          {project.notes&&<p className="mt-2 border-t border-[#edf0e9] pt-3 text-xs leading-6 text-[#78847b]">{project.notes}</p>}
          <div className="mt-4 flex items-center justify-between border-t border-[#edf0e9] pt-4"><span className="flex items-center gap-2 text-[10px] text-[#8b968d]"><Check size={13}/>{project.tasks?.length||0} {labels.count}</span><button type="button" onClick={()=>deleteProject(project.id)} className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#a26b62] transition hover:text-[#8c3f37]"><Trash2 size={13}/>{labels.delete}</button></div>
        </article>)}</div>}
    </section>
  </div>;
}
