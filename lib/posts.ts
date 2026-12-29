import fs from "fs";
import path from "path";
import probe from "probe-image-size";
import projects from "../content/projects.json";
import { PesePost, ProjectEntry } from "./interfaces";

// Adds the image's intrinsic size (read at build time) so the gallery can
// pick a landscape / square / portrait card for it.
const withDimensions = async (entry: ProjectEntry): Promise<PesePost> => {
  const img = fs.createReadStream(path.join(process.cwd(), "public", entry.image));
  const { width, height } = await probe(img);
  return { ...entry, imgWidth: width, imgHeight: height };
};

// Entries are listed in content/projects.json in display order.
export const getProjects = async () => ({
  built: await Promise.all(projects.built.map(withDimensions)),
  experiments: await Promise.all(projects.experiments.map(withDimensions)),
});
