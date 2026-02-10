import fs from "node:fs";
import path from "node:path";
import { blogPosts, projects } from "./data";

export function getProjectById(projectId: string) {
  return projects.find((project) => project.id === projectId) ?? null;
}

export function getBlogPostById(blogId: string) {
  return blogPosts.find((post) => post.id === blogId) ?? null;
}

export function getProjectImages(projectId: string): string[] {
  const projectImagesDir = path.join(
    process.cwd(),
    "public",
    "images",
    "pages",
    "projects",
    projectId
  );

  if (!fs.existsSync(projectImagesDir)) {
    return [];
  }

  const images = fs
    .readdirSync(projectImagesDir)
    .filter((filename) => {
      const lower = filename.toLowerCase();
      if (!/(\.jpg|\.jpeg|\.png|\.gif|\.webp)$/.test(lower)) {
        return false;
      }
      if (filename === "hero.jpg") {
        return false;
      }
      return !/-\d+w\.(jpg|jpeg|png|gif|webp)$/i.test(filename);
    })
    .sort((a, b) => {
      const getSortKey = (name: string) => {
        const match = name.match(/(\d+)/);
        return match ? parseInt(match[1], 10) : 999;
      };
      return getSortKey(a) - getSortKey(b);
    });

  return images;
}
