import logging
from email.utils import parseaddr

from django.conf import settings
from django.contrib.auth import get_user_model
from django.contrib.auth.backends import BaseBackend
from django.contrib.auth.hashers import check_password, make_password
from django.core.cache import cache

logger = logging.getLogger(__name__)

ADMINS = [parseaddr(email)[1].lower() for email in settings.ADMINS]

User = get_user_model()


class SettingsBackend(BaseBackend):
    """
    Authenticate against the settings ADMINS/MANAGERS and ADMIN_PASSWORD.
    Falls back to username authentication for backward compatibility.

    Use the email address instead of username and a hash of the password.
    For example:

    ADMINS = MANAGERS = ["john@example.com", '"Ng, Mary" <mary@example.com>']
    ADMIN_PASSWORD = 'abcd@123'
    """

    def authenticate(self, request, username=None, password=None, **kwargs):
        email_valid = username in ADMINS
        pwd_valid = check_password(password, make_password(settings.ADMIN_PASSWORD))
        ip = request.META.get("REMOTE_ADDR", "") if request else ""
        cache_key = f"auth_attempts:{ip}:{username}"
        attempts = cache.get(cache_key, 0)

        if email_valid and pwd_valid:
            if attempts >= 5:
                logger.warning(f"Rate limit exceeded from {ip}")
                return None

            try:
                user = User.objects.get(email=username)
            except User.DoesNotExist:
                user = User(email=username, username=username)
                user.is_staff = user.is_superuser = True
                user.set_password(settings.ADMIN_PASSWORD)
                user.save()

            if user:
                cache.delete(cache_key)
                logger.info(
                    f"User {user.email} authenticated successfully",
                    extra={
                        "user_id": user.id,
                        "ip_address": ip,
                        "user_agent": request.META.get("HTTP_USER_AGENT")
                        if request
                        else "",
                    },
                )
            return user

        cache.set(cache_key, attempts + 1, timeout=300)  # 5 minute lockout
        logger.warning(
            f"Authentication failed: No user found for {username}",
            extra={
                "credentials": {k: v for k, v in kwargs.items() if k != "password"},
                "ip_address": ip,
            },
        )
        return None

    def get_user(self, user_id):
        cache_key = f"user:{user_id}"
        user = cache.get(cache_key)

        if user is None:
            try:
                user = User.objects.get(pk=user_id)
                cache.set(cache_key, user, timeout=300)
            except User.DoesNotExist:
                return None

        return user

    def has_perm(self, user_obj, perm, obj=None):
        return user_obj.get_username() in ADMINS
