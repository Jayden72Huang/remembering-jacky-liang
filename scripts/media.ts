import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";

// Keep the existing site's media out of source control. Never import a changed image.
const images = {
  "jacky-liang-portrait.png": "fb910771af5858d245ae4f298fceb8e11eb63dea86a884f8620108d4bf41d06d",
  "simulated-subway-platform.webp": "446127750cc848c428deb42eab492733b30dd671656917d2a51e3540f7850892",
};

await mkdir("public/media", { recursive: true });
for (const [name, digest] of Object.entries(images)) {
  const file = "public/media/" + name;
  const local = await readFile(file).catch((error: NodeJS.ErrnoException) => {
    if (error.code !== "ENOENT") throw error;
    return undefined;
  });
  let bytes = local;
  if (!bytes) {
    const response = await fetch("https://remembering-jacky-liang.vercel.app/media/" + name, {
      redirect: "error", signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw new Error("Missing site media: " + name);
    bytes = Buffer.from(await response.arrayBuffer());
  }
  if (createHash("sha256").update(bytes).digest("hex") !== digest) {
    throw new Error("Unexpected site media: " + name);
  }
  if (!local) await writeFile(file, bytes, { flag: "wx" });
}
