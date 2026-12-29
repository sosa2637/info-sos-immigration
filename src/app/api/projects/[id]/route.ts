import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/../auth";
import { prisma } from "@/lib/prisma";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, { params }: Context) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const body = await request.json().catch(() => null);
  const existing = await prisma.mobilityProject.findFirst({ where: { id, userId: session.user.id }, select: { id: true } });
  if (!existing) return NextResponse.json({ error: "Project not found." }, { status: 404 });
  const data: { title?: string; originCountry?: string; destinationCountry?: string; projectType?: string; status?: "DRAFT" | "ACTIVE" | "PAUSED" | "COMPLETED" | "ARCHIVED"; targetDepartureAt?: Date | null; notes?: string | null } = {};
  if (typeof body?.title === "string") { const value = body.title.trim(); if (value.length < 3 || value.length > 120) return NextResponse.json({ error: "Invalid title." }, { status: 400 }); data.title = value; }
  if (typeof body?.originCountry === "string") { const value = body.originCountry.trim(); if (value.length < 2 || value.length > 80) return NextResponse.json({ error: "Invalid origin country." }, { status: 400 }); data.originCountry = value; }
  if (typeof body?.destinationCountry === "string") { const value = body.destinationCountry.trim(); if (value.length < 2 || value.length > 80) return NextResponse.json({ error: "Invalid destination country." }, { status: 400 }); data.destinationCountry = value; }
  if (typeof body?.projectType === "string") { const value = body.projectType; if (!["STUDY", "WORK", "VISIT", "FAMILY", "SETTLEMENT", "OTHER"].includes(value)) return NextResponse.json({ error: "Invalid project type." }, { status: 400 }); data.projectType = value; }
  if (typeof body?.status === "string") { if (!["DRAFT", "ACTIVE", "PAUSED", "COMPLETED", "ARCHIVED"].includes(body.status)) return NextResponse.json({ error: "Invalid status." }, { status: 400 }); data.status = body.status; }
  if (body?.targetDepartureAt !== undefined) { const value = body.targetDepartureAt ? new Date(body.targetDepartureAt) : null; if (value && Number.isNaN(value.getTime())) return NextResponse.json({ error: "Invalid date." }, { status: 400 }); data.targetDepartureAt = value; }
  if (typeof body?.notes === "string" || body?.notes === null) { const value = body.notes?.trim() ?? ""; if (value.length > 4000) return NextResponse.json({ error: "Notes are too long." }, { status: 400 }); data.notes = value || null; }
  const project = await prisma.mobilityProject.update({ where: { id }, data });
  return NextResponse.json({ project });
}

export async function DELETE(_request: NextRequest, { params }: Context) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const result = await prisma.mobilityProject.deleteMany({ where: { id, userId: session.user.id } });
  if (result.count === 0) return NextResponse.json({ error: "Project not found." }, { status: 404 });
  return NextResponse.json({ success: true });
}
