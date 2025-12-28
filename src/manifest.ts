import packageJson from "../package.json";
import { hostMatches } from "./const";
import { defineManifest } from "@crxjs/vite-plugin";

const { version, description } = packageJson;

const [major, minor, patch] = version.replace(/[^\d.-]+/g, "").split(/[.-]/);

export default defineManifest(async () => ({
  manifest_version: 3,
  name: description,
  description: description,
  version: `${major}.${minor}.${patch}`,
  author: {
    name: "作者名称",
    email: "example@gmail.com",
  },
  minimum_chrome_version: "103",
  version_name: version,
  content_scripts: [
    {
      js: ["src/scopes/content/index.ts"],
      matches: hostMatches,
      run_at: "document_end",
    },
  ],
  background: {
    service_worker: "src/scopes/background/index.ts",
    type: "module",
  },
  permissions: ["tabs", "scripting", "storage","activeTab","alarms"],
  options_page: "src/scopes/options/index.html",
  action: {
    default_icon: "assets/logo-128.png",
    default_popup: "src/scopes/popup/index.html",
  },
  host_permissions: hostMatches,
  icons: {
    "16": "assets/logo-16.png",
    "19": "assets/logo-19.png",
    "32": "assets/logo-32.png",
    "38": "assets/logo-38.png",
    "48": "assets/logo-48.png",
    "128": "assets/logo-128.png",
  },
  web_accessible_resources: [
    {
      resources: ["*"],
      matches: hostMatches,
    },
  ],
  externally_connectable: {
    matches: hostMatches,
  },
}));
