from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path, re_path
from django.views.decorators.csrf import csrf_exempt
from drf_spectacular.views import (
    SpectacularJSONAPIView,
    SpectacularRedocView,
    SpectacularSwaggerView,
)
from django.views.generic import RedirectView
from rest_framework.routers import DefaultRouter, SimpleRouter

from apps.courses.urls import router as courses_router


router = DefaultRouter() if settings.DEBUG else SimpleRouter()
router.registry.extend(courses_router.registry)

version_patterns = [
    # Swagger
    path(
        "openapi.json",
        csrf_exempt(SpectacularJSONAPIView.as_view()),
        name="schema",
    ),
    path(
        "docs/",
        SpectacularSwaggerView.as_view(url_name="schema"),
        name="docs",
    ),
    path(
        "redoc/",
        SpectacularRedocView.as_view(url_name="schema"),
        name="redoc",
    ),
    # APIs
    path(
        "",
        include(router.urls),
    ),
]

redirect_patterns = [
    # Redirect
    path(
        source,
        RedirectView.as_view(
            url=f"/{settings.REST_FRAMEWORK['DEFAULT_VERSION']}/{source}",
            permanent=False,
        ),
    )
    for source in ["docs/", "redoc/", ""]
]

urlpatterns = [
    # Admin
    path("admin/", admin.site.urls),
    # APIs
    path("", include(redirect_patterns)),
    re_path(
        rf"^(?P<version>{'|'.join(settings.REST_FRAMEWORK['ALLOWED_VERSIONS'])})/",
        include(version_patterns),
    ),
    path("api-auth/", include("rest_framework.urls", namespace="rest_framework")),
]

if settings.DEBUG and not settings.TESTING:
    import debug_toolbar

    urlpatterns += [
        path("__debug__/", include(debug_toolbar.urls)),
        re_path(r"^silk/", include("silk.urls", namespace="silk")),
    ]
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
