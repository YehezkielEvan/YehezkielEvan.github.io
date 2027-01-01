import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base './' membuat situs jalan di username.github.io maupun username.github.io/nama-repo
export default defineConfig({ plugins: [react()], base: "./" });
