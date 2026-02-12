# Admin Link Set

This is the full admin destination link set currently used by the project.
The left-hand Django nav sidebar is intentionally disabled, but these routes remain active.

## CMS Hubs

- Dashboard launcher: `/admin/`
- Frontend Content hub: `/admin/content/`
- Automation Tools hub: `/admin/automation/`

## Content Models

- Blog posts (list): `/admin/blog/blogpost/`
- Blog posts (add): `/admin/blog/blogpost/add/`

- Projects (list): `/admin/projects/project/`
- Projects (add): `/admin/projects/project/add/`
  Project details are now managed directly on the Project edit form (`location`, `project_type`, `built`, `size`).

- Project assets (list): `/admin/projects/projectasset/`
- Project assets (add): `/admin/projects/projectasset/add/`

- Asset library (list): `/admin/cms/asset/`
- Asset library (add): `/admin/cms/asset/add/`

## Auth Models

- Users (list): `/admin/auth/user/`
- Users (add): `/admin/auth/user/add/`

- Groups (list): `/admin/auth/group/`
- Groups (add): `/admin/auth/group/add/`

## Utilities

- Health check: `/health/`
