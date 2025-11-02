// @ts-check
import { defineConfig } from "astro/config"
import tailwind from "@astrojs/tailwind";
import cloudProviderFetchAdapter from "@wix/cloud-provider-fetch-adapter"
import wix from "@wix/astro";
import monitoring from "@wix/monitoring-astro"
import react from "@astrojs/react";
import sourceAttrsPlugin from "@wix/babel-plugin-jsx-source-attrs"
import dynamicDataPlugin from "@wix/babel-plugin-jsx-dynamic-data"
import customErrorOverlayPlugin from "./vite-error-overlay-plugin.js"

const isBuild = process.env.NODE_ENV == "production"

// https://astro.build/config
export default defineConfig({
  output: "server",
  integrations: [
    {
      name: "framewire",
      hooks: {
        "astro:config:setup": ({ injectScript, command 
          if (command === "dev") {
            injectScript(
              "page",
              `const version = new URLSearchParams(location.sear
              if (version){
                const localUrl = 'http://localhost:3202/framewire/index.mjs
                const cdnUrl = \`https://static.parastorage.com/services/framewire/



