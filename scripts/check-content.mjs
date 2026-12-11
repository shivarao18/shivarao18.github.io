import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const source = readFileSync(new URL("../src/content/site.ts", import.meta.url), "utf8");
const pages = [
  "src/app/page.tsx",
  "src/app/layout.tsx",
  "src/app/projects/[slug]/page.tsx",
  "src/components/footer.tsx",
  "src/components/header.tsx",
]
  .map((path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8"))
  .join("\n");

const failures = [];

function expect(condition, message) {
  if (!condition) failures.push(message);
}

const emails = source.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) ?? [];
expect(
  emails.length === 1 && emails[0] === "shiva.thummanapalli@gmail.com",
  `unexpected emails in content: ${emails.join(", ")}`,
);
expect(!pages.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i), "an email is hardcoded outside the content file");
expect(!source.includes("shivathummanapalli13@gmail.com"), "old contact email still present");
expect(!pages.includes("shivathummanapalli13@gmail.com"), "old contact email still present on a page");
const blockedEmail = "thummanapalli" + "sk@" + "gmail.com";
expect(!(source + pages).includes(blockedEmail), "forbidden email");
expect(!/352[-.\s]?709[-.\s]?5338/.test(source + pages), "phone number appeared in site copy");
expect(source.includes("https://www.linkedin.com/in/shivathummanapalli"), "LinkedIn URL missing");
expect(!source.includes("shivakumarrt"), "old LinkedIn URL still present");
expect(source.includes("https://github.com/shivarao18/SmartSpend"), "SmartSpend URL missing");
expect(!source.includes('export const SMARTSPEND_REPO_URL = "TODO"'), "SmartSpend is still a TODO");
expect(source.includes('export const SLM_REPO_URL = "TODO"'), "SLM TODO missing");
expect(!/href:\s*"TODO"/.test(pages), "a page uses the TODO string as a link");
expect(!/\bvisa\b|H-1B|H1B/i.test(source + pages), "visa status appeared in site copy");
expect(source.includes("May 2025 – Mar 2026"), "UnitedHealth end date missing");
expect(!/UnitedHealth Group[\s\S]{0,120}present/i.test(source), "UnitedHealth still marked current");
expect(!source.includes("May 2025 to present"), "UnitedHealth still marked current");
expect(!source.includes("Dec 2022 to Jul 2024"), "old Worksmart dates still present");
expect(!source.includes("Software Engineer, ML & Data Systems"), "old Worksmart title still present");

expect(!source.includes("500 ms"), "old SmartSpend p95 is still in the site copy");
expect(!source.includes("200 ms"), "old SmartSpend p95 is still in the site copy");
expect(!source.includes("0.94 MRR"), "old SmartSpend MRR is still in the site copy");
expect(!/68 (cases|test)/.test(source), "old SmartSpend test count is still in the site copy");
expect(!source.includes("11,074"), "old Locust request count is still in the site copy");
expect(!source.includes("6 ms"), "mock Locust median is still in the site copy");
expect(!/Locust/i.test(source), "Locust mock-backend claim is still in the site copy");
expect(!source.includes("GPU benchmark in progress"), "placeholder GPU benchmark claim remains");
expect(!source.includes("No accuracy claims"), "placeholder accuracy disclaimer remains");
expect(!source.includes("In progress"), "SLM project is still marked in progress");

for (const fact of [
  "0.95",
  "0.93",
  "0.938",
  "0.30 to 0.70",
  "14.4 ms",
  "25.9 ms",
  "3.5 ms",
  "14.8 ms",
  "1.7 ms",
  "104 unit",
  "5 Testcontainers",
  "86.4%",
  "84.6%",
  "89.4%",
  "81.9%",
  "99.9%",
  "0.596s",
  "1.033s",
  "19.7 req/s",
  "$0.010",
  "1,073 tok/s",
  "vLLM 0.10.2",
  "xgrammar",
  "Qwen2.5-3B-Instruct",
  "Qwen2.5-7B-Instruct",
  "RTX PRO 4500",
  "Dec 10, 2026",
  "about 90 ms",
  "83.2%",
  "15k train",
  "Scholarship Auditions",
  "Oct 2026 – Present",
  "UnitedHealth Group",
  "Worksmart Technologies",
  "Machine Learning Engineer",
  "Jul 2023 – Jun 2024",
  "Coincent.ai",
  "Jul 2022 – Oct 2022",
  "University of Florida",
  "Aug 2024 – May 2026",
  "GPA 3.9",
  "Guru Ghasidas Vishwavidyalaya",
  "Jul 2020 – May 2024",
  "GPA 3.8",
  "90%+",
  "~7.3 GB",
]) {
  expect(source.includes(fact), `missing fact: ${fact}`);
}

const pdf = spawnSync(
  "python3",
  [
    "-c",
    "from pypdf import PdfReader; print('\\n'.join(p.extract_text() or '' for p in PdfReader('public/Shiva_Thummanapalli_Resume.pdf').pages))",
  ],
  {
    cwd: fileURLToPath(new URL("..", import.meta.url)),
    encoding: "utf8",
  },
);
expect(pdf.status === 0, pdf.stderr || "could not read the resume PDF");
const text = pdf.stdout || "";
for (const fact of [
  "Shiva Thummanapalli",
  "shiva.thummanapalli@gmail.com",
  "linkedin.com/in/shivathummanapalli",
  "github.com/shivarao18",
  "Scholarship Auditions",
  "Oct 2026",
  "UnitedHealth Group",
  "May 2025",
  "Mar 2026",
  "Worksmart Technologies",
  "Coincent",
  "University of Florida",
  "3.9",
  "Guru Ghasidas Vishwavidyalaya",
  "3.8",
  "SmartSpend",
  "90%",
  "25.9 ms to 3.5 ms",
  "ASEE",
  "7.3 GB",
]) {
  expect(text.includes(fact), `resume PDF missing: ${fact}`);
}
expect(!text.includes("500 ms"), "resume PDF still has the old p95");
expect(!text.includes("200 ms"), "resume PDF still has the old p95");
expect(!text.includes("shivathummanapalli13@gmail.com"), "resume PDF still has the old contact email");
expect(!text.includes(blockedEmail), "resume PDF has a forbidden email");
expect(!/UnitedHealth Group[\s\S]{0,80}Present/.test(text), "resume PDF still marks UnitedHealth as present");

if (failures.length) {
  console.error(failures.map((item) => `- ${item}`).join("\n"));
  process.exit(1);
}
console.log("content checks passed");
