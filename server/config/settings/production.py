from .base import *

ALLOWED_HOSTS = os.environ.get("ALLOWED_HOSTS").split(",")

STATIC_ROOT = BASE_DIR.parent / "staticfiles"

MIDDLEWARE += [
    "whitenoise.middleware.WhiteNoiseMiddleware",
]

STATICFILES_STORAGE = "whitenoise.storage.CompressedManifestStaticFilesStorage"

WEB_CONCURRENCY = 4
