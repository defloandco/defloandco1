# Seed Media

This directory stores local seed assets for non-Docker development.

- Default local Django `MEDIA_ROOT` points here when `MEDIA_ROOT` env var is not set.
- Docker Compose does **not** use this folder for runtime uploads.
- Runtime uploads in Compose go to `/data/media` via the named volume `backend_data`.

Notes:

- Keep this folder for seed/reference files only.
- Do not treat this directory as production/staging upload storage.
