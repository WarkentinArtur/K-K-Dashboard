import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// Build als eine einzige HTML-Datei, damit die Vorschau ohne Server geöffnet und als Link geteilt werden kann.
export default defineConfig({ plugins: [react(), viteSingleFile()], base: "./" });
