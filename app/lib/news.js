
import "server-only";
import prisma from "./prisma";

export async function getPublishedNews() {
  return prisma.newsReport.findMany({
    where: {
      status: "PUBLISHED",
    },
    select: {
      id: true,
      headline: true,
      content: true,
      category: true,
      language: true,
      imageUrl: true,
      tags: true,
      createdAt: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getPublishedNewsById(id) {
  return prisma.newsReport.findFirst({
    where: {
      id: Number(id),
      status: "PUBLISHED",
    },
    select: {
      id: true,
      headline: true,
      content: true,
      category: true,
      language: true,
      imageUrl: true,
      tags: true,
      createdAt: true,
    },
  });
}