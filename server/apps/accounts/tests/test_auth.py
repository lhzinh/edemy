import pytest
from django.contrib.auth import authenticate
from django.core.cache import cache
from django.conf import settings
from email.utils import parseaddr

pytestmark = pytest.mark.django_db

ADMINS = [parseaddr(email)[1].lower() for email in settings.ADMINS]


@pytest.fixture(autouse=True)
def _clear_cache():
    cache.clear()


class TestSettingsBackend:
    def test_authenticate_with_email(self):
        user = authenticate(
            request=None, username=ADMINS[0], password=settings.ADMIN_PASSWORD
        )
        assert user is not None
        assert user.email == "admin@gmail.com"

    def test_authenticate_case_insensitive(self):
        user = authenticate(
            request=None, username=ADMINS[0].upper(), password=settings.ADMIN_PASSWORD
        )
        assert user is None

    def test_authenticate_wrong_password(self):
        user = authenticate(
            request=None, username=ADMINS[0], password="wrong_password"
        )
        assert user is None
