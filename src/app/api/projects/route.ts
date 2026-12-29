import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/../auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const projects = await prisma.mobilityProject.findMany({
    where: { userId: session.user.id },
    include: { tasks: { orderBy: { sortOrder: "asc" } } },
    orderBy: { updatedAt: "desc" },
  });
  return NextResponse.json({ projects });
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await request.json().catch(() => null);
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  const originCountry = typeof body?.originCountry === "string" ? body.originCountry.trim() : "";
  const destinationCountry = typeof body?.destinationCountry === "string" ? body.destinationCountry.trim() : "";
  const projectType = typeof body?.projectType === "string" ? body.projectType.trim() : "";
  const notes = typeof body?.notes === "string" ? body.notes.trim() : "";
  const allowedTypes = ["STUDY", "WORK", "VISIT", "FAMILY", "SETTLEMENT", "OTHER"];
  const targetDepartureAt = body?.targetDepartureAt ? new Date(body.targetDepartureAt) : null;
  if (title.length < 3 || title.length > 120 || originCountry.length < 2 || originCountry.length > 80 || destinationCountry.length < 2 || destinationCountry.length > 80 || !allowedTypes.includes(projectType) || (targetDepartureAt && Number.isNaN(targetDepartureAt.getTime())) || notes.length > 4000) {
    return NextResponse.json({ error: "Invalid project details." }, { status: 400 });
  }
  const project = await prisma.mobilityProject.create({
    data: { userId: session.user.id, title, originCountry, destinationCountry, projectType, notes: notes || null, targetDepartureAt },
  });
  return NextResponse.json({ project }, { status: 201 });
}
