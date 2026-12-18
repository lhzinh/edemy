from courses.filters import CourseFilter
from courses.paginators import StandardResultsSetPagination
from courses.selectors import CategorySelector, CourseSelector
from courses.serializers import CategorySerializer, CourseSerializer
from rest_framework import mixins, viewsets


class CategoryViewSet(mixins.ListModelMixin, viewsets.GenericViewSet):
    queryset = CategorySelector().all()
    serializer_class = CategorySerializer
    lookup_field = "slug"


class CourseViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = CourseSelector().all()
    serializer_class = CourseSerializer
    filterset_class = CourseFilter
    pagination_class = StandardResultsSetPagination
    lookup_field = "slug"
