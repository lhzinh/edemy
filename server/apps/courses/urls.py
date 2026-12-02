from courses.views import CategoryViewSet, CourseViewSet
from rest_framework.routers import SimpleRouter

router = SimpleRouter()
router.register(r"categories", CategoryViewSet, basename="category")
router.register(r"courses", CourseViewSet, basename="course")
