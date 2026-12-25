# Codex working rules — Fanda public website

Scope: This repository is the PUBLIC website for www.fandatravel.co.uk, deployed by Cloudflare Workers Builds from `public/`. It is NOT confirmed to contain the internal AI collaboration center, C03, A14 or B1 source code.

## Before coding
- Identify the exact requested change and relevant paths. Do not scan unrelated folders or repeatedly summarize the entire repository.
- Read this file and only the files necessary for the task.
- Provide a short plan, acceptance criteria, and expected files before making substantive changes.
- Prefer minimal, reversible diffs. Avoid unrelated refactors.
- Do not install paid services or call paid APIs.
- Never commit credentials, personal/customer data, supplier confidential pricing, private operational records or internal AI task logs to this public repository.
- Do not change deployment settings, production branch or publish without explicit approval.
- Do not assume any automated test suite exists. Determine appropriate checks from the actual changed files; report checks not run.
- Summarize changed files, evidence, remaining issues and rollback path at delivery.

## Context and efficiency
- Reuse previous task outcomes and existing files; avoid recreating documentation or tools.
- Use targeted file reads and small commits. Do not run repetitive tests without new changes or a clear reason.
- Keep all internal platform development separate until its actual repository and access permissions are verified.
