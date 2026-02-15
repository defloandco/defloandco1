"""Tests for CMS public API endpoints and submission models."""

import json

from django.test import TestCase
from django.urls import reverse

from .models import Contact


class ContactApiTests(TestCase):
    """Validate contact form API behavior."""

    def test_creates_submission_for_valid_payload(self) -> None:
        response = self.client.post(
            reverse("contact-submission-api"),
            data=json.dumps(
                {
                    "firstName": "Jane",
                    "lastName": "Doe",
                    "email": "jane@example.com",
                    "referralSource": "Instagram",
                    "message": "I would love to discuss a kitchen renovation.",
                }
            ),
            content_type="application/json",
            HTTP_X_FORWARDED_FOR="203.0.113.10, 10.0.0.2",
            HTTP_USER_AGENT="pytest-agent/1.0",
        )

        self.assertEqual(response.status_code, 201)
        self.assertEqual(Contact.objects.count(), 1)

        submission = Contact.objects.get()
        self.assertEqual(submission.first_name, "Jane")
        self.assertEqual(submission.last_name, "Doe")
        self.assertEqual(submission.email, "jane@example.com")
        self.assertEqual(submission.referral_source, "Instagram")
        self.assertEqual(submission.submitted_from, "203.0.113.10")
        self.assertEqual(submission.user_agent, "pytest-agent/1.0")

    def test_rejects_invalid_payload(self) -> None:
        response = self.client.post(
            reverse("contact-submission-api"),
            data=json.dumps(
                {
                    "firstName": "",
                    "lastName": "",
                    "email": "invalid-email",
                    "message": "",
                }
            ),
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 400)
        payload = response.json()
        self.assertIn("errors", payload)
        self.assertIn("firstName", payload["errors"])
        self.assertIn("lastName", payload["errors"])
        self.assertIn("email", payload["errors"])
        self.assertIn("message", payload["errors"])
        self.assertEqual(Contact.objects.count(), 0)

    def test_rejects_non_json_payload(self) -> None:
        response = self.client.post(
            reverse("contact-submission-api"),
            data="not-json",
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(Contact.objects.count(), 0)
