# Work Card 06 — GitHub + Vercel Proof

## Goal
Push ke GitHub dan deploy ke Vercel untuk proof Vibe 101.

## Inputs
- build-status.md · Git identity: ijamsan / mshahrulnizam997@gmail.com
- GitHub: mshahrulnizam997-sudo · Vercel: ijamsan

## Files likely touched
- Repo GitHub (baru): ijam-intro
- Vercel project (baru)
- `.gitignore` (kalau perlu — tiada secrets dalam repo)

## Instructions for the coding agent
1. Sahkan tiada secrets dalam code (semak dulu!).
2. `git init` → `git add .` → `git commit -m "build: ijam intro site"`
3. Boss cipta **empty repo** `ijam-intro` di GitHub (TANPA README/license/gitignore).
4. `git branch -M main` → `git remote add origin <repo-url>` → `git push -u origin main`
5. Vercel: Import GitHub repo → framework "Other" (static) → tiada build command perlu → Deploy.
6. Buka live URL, test full flow.

## What not to do
- Jangan push sebelum Boss sahkan tiada secrets
- Jangan buat repo public/private tanpa tanya Boss (tanya pilihan)
- Jangan deploy kalau Work Card 05 belum LULUS

## Done when
- Repo GitHub ada semua fail
- Vercel live URL berfungsi
- Full flow tested di live URL

## Verification steps
- `git log` — commit ada
- GitHub repo — fail lengkap
- Vercel URL — page load, CTA berfungsi
- Design check: live page sama macam localhost.

## Localhost test before continuing
Tiada localhost test — test di **live URL**:
- Buka Vercel URL di phone — layout mobile betul
- Klik CTA — GitHub buka
- Animasi jalan

## Proof
- Kuat: Vercel URL + GitHub URL + penerangan pendek → submit untuk Vibe 101
- Kemaskini build-status.md: stage = Shipped + links

## Stop condition
Kalau push/deploy gagal (auth, nama repo), berhenti dan tampal error.

## Status
Not started
