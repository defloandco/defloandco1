"""Public JSON API views for CMS-adjacent frontend interactions."""

from __future__ import annotations

import ipaddress
import json

from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.http import HttpRequest, JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST

from .models import Contact


def _extract_client_ip(request: HttpRequest) -> str | None:
    """Return a normalized client IP using forwarded or remote metadata."""

    candidates: list[str] = []
    forwarded_for = request.headers.get("X-Forwarded-For", "")
    if forwarded_for:
        candidates.extend(item.strip() for item in forwarded_for.split(",") if item.strip())

    remote_addr = request.META.get("REMOTE_ADDR", "").strip()
    if remote_addr:
        candidates.append(remote_addr)

    for candidate in candidates:
        try:
            return str(ipaddress.ip_address(candidate))
        except ValueError:
            continue
    return None


def _string(payload: dict, key: str) -> str:
    """Return a trimmed string value for a payload key."""

    value = payload.get(key, "")
    if isinstance(value, str):
        return value.strip()
    return ""


@csrf_exempt
@require_POST
def contact_submission_api(request: HttpRequest) -> JsonResponse:
    """Persist a contact form submission from the public frontend."""

    try:
        payload = json.loads(request.body.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError):
        return JsonResponse({"errors": {"form": "Invalid JSON payload."}}, status=400)

    if not isinstance(payload, dict):
        return JsonResponse({"errors": {"form": "Invalid JSON payload."}}, status=400)

    first_name = _string(payload, "firstName")
    last_name = _string(payload, "lastName")
    email = _string(payload, "email")
    referral_source = _string(payload, "referralSource")
    message = _string(payload, "message")

    errors: dict[str, str] = {}
    if not first_name:
        errors["firstName"] = "First name is required."
    elif len(first_name) > 100:
        errors["firstName"] = "First name must be 100 characters or fewer."

    if not last_name:
        errors["lastName"] = "Last name is required."
    elif len(last_name) > 100:
        errors["lastName"] = "Last name must be 100 characters or fewer."

    if not email:
        errors["email"] = "Email is required."
    elif len(email) > 254:
        errors["email"] = "Email must be 254 characters or fewer."
    else:
        try:
            validate_email(email)
        except ValidationError:
            errors["email"] = "Enter a valid email address."

    if len(referral_source) > 255:
        errors["referralSource"] = "This field must be 255 characters or fewer."

    if not message:
        errors["message"] = "Message is required."
    elif len(message) > 5000:
        errors["message"] = "Message must be 5000 characters or fewer."

    if errors:
        return JsonResponse({"errors": errors}, status=400)

    submission = Contact.objects.create(
        first_name=first_name,
        last_name=last_name,
        email=email,
        referral_source=referral_source,
        message=message,
        submitted_from=_extract_client_ip(request),
        user_agent=request.headers.get("User-Agent", "")[:512],
    )

    return JsonResponse({"ok": True, "id": submission.id}, status=201)
