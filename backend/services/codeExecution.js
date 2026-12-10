const JUDGE0_URL = (process.env.JUDGE0_URL || "https://ce.judge0.com").replace(/\/$/, "");
const CACHE_TTL_MS = 10 * 60 * 1000;

const EXCLUDED_LANGUAGE_IDS = new Set([43, 44, 89]); // Plain Text, Executable, Multi-file program

const LANGUAGE_KEY_MAP = {
  "assembly": "asm",
  "bash": "shell",
  "basic": "vb",
  "c": "c",
  "c++": "cpp",
  "c#": "csharp",
  "clojure": "clojure",
  "cobol": "cobol",
  "common lisp": "lisp",
  "d": "d",
  "dart": "dart",
  "elixir": "elixir",
  "erlang": "erlang",
  "f#": "fsharp",
  "fortran": "fortran",
  "go": "go",
  "groovy": "groovy",
  "haskell": "haskell",
  "java": "java",
  "javafx": "java",
  "javascript": "javascript",
  "kotlin": "kotlin",
  "lua": "lua",
  "objective-c": "objective-c",
  "ocaml": "ocaml",
  "octave": "octave",
  "pascal": "pascal",
  "perl": "perl",
  "php": "php",
  "prolog": "prolog",
  "python": "python",
  "r": "r",
  "ruby": "ruby",
  "rust": "rust",
  "scala": "scala",
  "sql": "sql",
  "swift": "swift",
  "typescript": "typescript",
  "visual basic.net": "vb",
};

let cachedRuntimes = null;
let cacheTimestamp = 0;

function parseJudge0Language(entry) {
  const match = entry.name.match(/^(.+?)\s*\((.+)\)$/);
  const rawName = match ? match[1].trim() : entry.name.trim();
  const rawVersion = match ? match[2].trim() : "";

  const normalizedKey =
    LANGUAGE_KEY_MAP[rawName.toLowerCase()] ||
    rawName.toLowerCase().replace(/\s+/g, "-");

  // Extract clean version for matching defaults like "18.15.0" from "Node.js 18.15.0"
  const versionMatch = rawVersion.match(/(\d+\.\d+(?:\.\d+)?)/);
  const version = versionMatch ? versionMatch[1] : rawVersion;

  return {
    id: entry.id,
    language: normalizedKey,
    version,
    name: entry.name,
  };
}

function buildJudge0Headers() {
  const headers = { "Content-Type": "application/json" };
  if (process.env.JUDGE0_API_KEY) {
    headers["X-RapidAPI-Key"] = process.env.JUDGE0_API_KEY;
    if (process.env.JUDGE0_API_HOST) {
      headers["X-RapidAPI-Host"] = process.env.JUDGE0_API_HOST;
    }
  }
  return headers;
}

async function getRuntimes() {
  const now = Date.now();
  if (cachedRuntimes && now - cacheTimestamp < CACHE_TTL_MS) {
    return cachedRuntimes;
  }

  const response = await fetch(`${JUDGE0_URL}/languages`, {
    headers: buildJudge0Headers(),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Failed to fetch languages (${response.status}): ${text}`);
  }

  const data = await response.json();
  cachedRuntimes = data
    .filter((entry) => !EXCLUDED_LANGUAGE_IDS.has(entry.id))
    .map(parseJudge0Language);
  cacheTimestamp = now;

  return cachedRuntimes;
}

async function resolveLanguageId(language) {
  if (language && typeof language.id === "number") {
    return language.id;
  }

  const runtimes = await getRuntimes();
  const langKey = (language?.language || "").toLowerCase();
  const version = language?.version;

  if (langKey && version) {
    const exact = runtimes.find(
      (r) => r.language === langKey && r.version === version
    );
    if (exact) return exact.id;
  }

  if (langKey) {
    const fallback = runtimes.find((r) => r.language === langKey);
    if (fallback) return fallback.id;
  }

  return null;
}

function decodeBase64(value) {
  if (!value) return "";
  return Buffer.from(value, "base64").toString("utf8");
}

async function executeCode({ language, sourceCode, stdin = "" }) {
  if (!sourceCode || typeof sourceCode !== "string") {
    throw new Error("Source code is required");
  }

  const languageId = await resolveLanguageId(language);
  if (!languageId) {
    throw new Error(
      `Unsupported language: ${language?.language || "unknown"}`
    );
  }

  const payload = {
    language_id: languageId,
    source_code: Buffer.from(sourceCode, "utf8").toString("base64"),
  };

  if (stdin) {
    payload.stdin = Buffer.from(stdin, "utf8").toString("base64");
  }

  const response = await fetch(
    `${JUDGE0_URL}/submissions?base64_encoded=true&wait=true`,
    {
      method: "POST",
      headers: buildJudge0Headers(),
      body: JSON.stringify(payload),
    }
  );

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Code execution service error (${response.status}): ${text}`);
  }

  const result = await response.json();
  const stdout = decodeBase64(result.stdout);
  const stderr = decodeBase64(result.stderr);
  const compileOutput = decodeBase64(result.compile_output);
  const message = result.message || "";

  const errorParts = [compileOutput, stderr, message].filter(Boolean);
  const combinedError = errorParts.join("\n").trim();
  const statusId = result.status?.id;
  const isError =
    Boolean(combinedError) || (typeof statusId === "number" && statusId !== 3);

  const outputParts = [stdout, combinedError].filter(Boolean);
  const combinedOutput =
    outputParts.join("\n") ||
    (isError && result.status?.description ? result.status.description : "");

  return {
    run: {
      stdout,
      stderr: combinedError,
      output: combinedOutput,
      code: isError ? 1 : 0,
    },
    status: result.status,
    time: result.time,
    memory: result.memory,
  };
}

module.exports = {
  getRuntimes,
  executeCode,
};
