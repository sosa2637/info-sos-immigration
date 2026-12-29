import Link from "next/link";
import { cookies } from "next/headers";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Compass, Globe2, MoveUpRight, ShieldCheck, Sparkles } from "lucide-react";
import { getLocale, messages } from "@/lib/i18n";

export default async function Home() {
  const locale = getLocale((await cookies()).get("locale")?.value);
  const t = messages[locale].home;
  const en = locale === "en";
  const steps = en ? ["Clarify your destination", "Organize your next steps", "Move forward with confidence"] : ["Clarifiez votre destination", "Organisez vos prochaines étapes", "Avancez avec confiance"];
  return <div className="overflow-hidden bg-[#f7f7f3]">
    <section className="relative isolate min-h-[690px] overflow-hidden bg-[#173b32] text-[#f8f7f1]">
      <div className="absolute inset-0 -z-10 opacity-[0.16]" style={{backgroundImage:"radial-gradient(circle at 75% 38%, #d5b58b 0, transparent 25%), radial-gradient(circle at 78% 60%, #769285 0, transparent 35%), linear-gradient(120deg, transparent 40%, #0b211b 100%)"}}/>
      <div className="absolute -right-48 top-[-18rem] -z-10 size-[700px] rounded-full border border-white/10"/><div className="absolute -right-28 top-[-13rem] -z-10 size-[500px] rounded-full border border-white/10"/><div className="absolute right-[8%] top-[20%] -z-10 hidden h-[440px] w-[340px] rotate-[8deg] rounded-[48%_48%_42%_42%] border border-[#d8c5a6]/30 lg:block"/>
      <div className="mx-auto grid min-h-[690px] max-w-[1380px] items-center gap-16 px-5 py-24 sm:px-8 lg:grid-cols-[1.15fr_.85fr] lg:px-12">
        <div className="max-w-[760px]">
          <p className="mb-8 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#d9bd98]"><span className="h-px w-8 bg-[#d9bd98]"/>{t.eyebrow}</p>
          <h1 className="font-heading text-[clamp(3.25rem,7vw,6.6rem)] font-medium leading-[0.99] tracking-[-0.065em] text-[#fbfaf5]">{en ? <>A world of possibilities.<br/><span className="font-normal italic text-[#d9bd98]">A clearer way forward.</span></> : <>Le monde s’ouvre.<br/><span className="font-normal italic text-[#d9bd98]">Tracez votre voie.</span></>}</h1>
          <p className="mt-8 max-w-[510px] text-[15px] leading-8 text-[#c2d0c5]">{t.intro}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4"><Link href="/inscription" className="group inline-flex items-center gap-5 rounded-xl bg-[#e5c69d] px-6 py-4 text-[13px] font-semibold text-[#20392f] transition hover:bg-[#f0d8b7]">{t.start}<span className="flex size-7 items-center justify-center rounded-lg bg-[#173b32]/10 transition group-hover:translate-x-1"><ArrowUpRight size={16}/></span></Link><Link href="/destinations" className="inline-flex items-center gap-2 px-3 py-3 text-[13px] font-medium text-[#e1e8df] transition hover:text-white">{t.explore}<ArrowRight size={15}/></Link></div>
          <div className="mt-14 flex items-center gap-4 text-[10px] tracking-wide text-[#a8bbae]"><ShieldCheck size={15} className="text-[#d9bd98]"/>{t.note}</div>
        </div>
        <div className="relative mx-auto hidden w-full max-w-[430px] lg:block">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[48%_48%_1.6rem_1.6rem] border border-white/15 bg-[#294b3f]">
            <div className="absolute inset-0" style={{background:"linear-gradient(160deg, rgba(219,195,158,.22), transparent 45%), radial-gradient(ellipse at 50% 38%, #a9b7a0 0, #627f70 25%, #294b3f 68%, #173b32 100%)"}}/>
            <div className="absolute inset-x-0 bottom-0 h-[58%]" style={{background:"linear-gradient(160deg, transparent 0%, rgba(14,37,29,.2) 30%, rgba(11,30,24,.92) 100%)"}}/>
            <div className="absolute left-[14%] top-[18%] h-[55%] w-[72%] rounded-[50%] border border-[#e4d0ae]/25"/>
            <div className="absolute left-[22%] top-[25%] h-[43%] w-[56%] rounded-[50%] border border-[#e4d0ae]/20"/>
            <div className="absolute left-1/2 top-[22%] h-[49%] w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#e4d0ae]/60 to-transparent"/>
            <div className="absolute left-[12%] top-[48%] h-px w-[76%] bg-[#e4d0ae]/35"/>
            <div className="absolute bottom-10 left-9 right-9"><p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#d9bd98]">{en ? "Your journey, your pace" : "Votre parcours, votre rythme"}</p><p className="mt-3 font-heading text-3xl font-medium leading-tight tracking-[-0.04em] text-white">{en ? "Make room for what comes next." : "Faites place à la suite."}</p></div>
          </div>
          <div className="absolute -left-12 top-[16%] rounded-2xl border border-white/15 bg-[#23473a]/90 px-4 py-3 shadow-xl backdrop-blur"><div className="flex items-center gap-2 text-[10px] text-[#d7e0d7]"><span className="size-1.5 rounded-full bg-[#d9bd98]"/>{en ? "A plan that feels clear" : "Un projet plus clair"}</div></div>
          <div className="absolute -right-8 bottom-[18%] rounded-2xl border border-[#e6d2b5]/40 bg-[#f5eee2] px-5 py-4 text-[#244035] shadow-xl"><Compass size={19} strokeWidth={1.5}/><p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.18em]">{en ? "Find your direction" : "Trouvez votre direction"}</p></div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 border-t border-white/10"><div className="mx-auto flex max-w-[1380px] items-center justify-between px-5 py-4 text-[9px] uppercase tracking-[0.2em] text-[#9eb0a2] sm:px-8 lg:px-12"><span>01 / 03 — {en ? "A considered journey" : "Un parcours réfléchi"}</span><span className="flex items-center gap-2"><ArrowDown size={13}/>{en ? "Discover" : "Découvrir"}</span></div></div>
    </section>
    <section className="mx-auto max-w-[1380px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="grid gap-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-24"><div><p className="editorial-kicker">{t.section}</p><h2 className="editorial-title mt-5 max-w-md text-4xl leading-[1.08] sm:text-5xl">{t.heading}</h2><p className="mt-6 max-w-md text-[14px] leading-8 text-[#69756e]">{t.body}</p><Link href="/inscription" className="mt-8 inline-flex items-center gap-3 text-[13px] font-semibold text-[#173b32] hover:text-[#8a6a45]">{en ? "Start planning" : "Commencer à planifier"}<MoveUpRight size={16}/></Link></div>
        <div className="divide-y divide-[#e1e6de] border-y border-[#e1e6de]">{steps.map((step,index)=><div key={step} className="flex items-center gap-6 py-7 sm:gap-9"><span className="font-heading text-2xl font-light text-[#b4a184]">0{index+1}</span><p className="flex-1 font-heading text-xl font-medium tracking-tight text-[#263b30] sm:text-2xl">{step}</p><span className="flex size-9 items-center justify-center rounded-full border border-[#dce3da] text-[#6d8575]"><Check size={15}/></span></div>)}</div>
      </div>
    </section>
    <section className="bg-[#eeefe8]"><div className="mx-auto grid max-w-[1380px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:px-12 lg:py-24"><div><p className="editorial-kicker">{en ? "Thoughtfully designed" : "Pensé avec intention"}</p><h2 className="editorial-title mt-5 max-w-lg text-4xl leading-tight sm:text-5xl">{en ? "Clarity for the details. Confidence for the journey." : "De la clarté dans les détails. De la sérénité pour avancer."}</h2></div><div className="grid gap-7 sm:grid-cols-2"><div className="border-l border-[#c8d1c5] pl-5"><Globe2 className="text-[#8d704e]" size={20}/><h3 className="mt-4 font-heading text-lg font-semibold text-[#243c30]">{en ? "Your journey, centralized" : "Votre parcours centralisé"}</h3><p className="mt-2 text-[13px] leading-7 text-[#69756e]">{en ? "Keep your destinations, steps and deadlines together." : "Retrouvez vos destinations, étapes et échéances au même endroit."}</p></div><div className="border-l border-[#c8d1c5] pl-5"><Sparkles className="text-[#8d704e]" size={20}/><h3 className="mt-4 font-heading text-lg font-semibold text-[#243c30]">{en ? "A calmer way to plan" : "Une organisation plus simple"}</h3><p className="mt-2 text-[13px] leading-7 text-[#69756e]">{en ? "A clean overview to help you focus on what matters next." : "Une vue d’ensemble épurée pour vous concentrer sur l’essentiel."}</p></div></div></div></section>
    <section className="px-5 py-24 text-center sm:px-8 lg:py-28"><p className="editorial-kicker">{en ? "Your next chapter starts here" : "Votre prochain chapitre commence ici"}</p><h2 className="editorial-title mx-auto mt-5 max-w-2xl text-4xl leading-tight sm:text-5xl">{t.cta}</h2><p className="mx-auto mt-5 max-w-lg text-[14px] leading-7 text-[#69756e]">{t.ctaBody}</p><Link href="/inscription" className="button-primary mt-8">{t.begin}<ArrowUpRight size={16}/></Link></section>
  </div>;
}
