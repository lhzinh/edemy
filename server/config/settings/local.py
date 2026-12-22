from .base import *

ALLOWED_HOSTS = ["127.0.0.1", "localhost"]

INTERNAL_IPS = ["127.0.0.1", "::1"]

if not TESTING:
    INSTALLED_APPS += [
        "debug_toolbar",
        "silk",
    ]

    REST_FRAMEWORK.update(
        TEST_REQUEST_DEFAULT_FORMAT="json",
        TEST_REQUEST_RENDERER_CLASSES=[
            "rest_framework.renderers.MultiPartRenderer",
            "rest_framework.renderers.JSONRenderer",
            "rest_framework.renderers.TemplateHTMLRenderer",
        ],
    )

    MIDDLEWARE += [
        "debug_toolbar.middleware.DebugToolbarMiddleware",
        "silk.middleware.SilkyMiddleware",
    ]

    DEBUG_TOOLBAR_CONFIG = {"SHOW_TOOLBAR_CALLBACK": lambda request: DEBUG}

    SILKY_AUTHENTICATION = SILKY_AUTHORISATION = SILKY_META = True
    SILKY_MAX_REQUEST_BODY_SIZE = -1  # Silk takes anything <0 as no limit
    SILKY_MAX_RESPONSE_BODY_SIZE = 1024  # If response body>1024kb, ignore


CORS_ALLOW_ALL_ORIGINS = True


# Email
# https://docs.djangoproject.com/en/6.1/topics/email/#topic-email-configuration

MAILERS = {
    "default": {
        "BACKEND": "django.core.mail.backends.console.EmailBackend",
    },
}
