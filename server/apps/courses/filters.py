from core.filters import FilterSet
from courses.models import Course
from django.utils.translation import gettext_lazy as _
from django_filters import rest_framework as filters
from django_filters.widgets import RangeWidget


class CourseFilter(FilterSet):
    price = filters.RangeFilter(
        widget=RangeWidget(), label=_("Price"), help_text=_("Use 0 for a free course.")
    )
    category = filters.CharFilter(
        field_name="category__slug",
        lookup_expr="iexact",
        label=_("Category"),
        help_text=_("e.g. 'web-development'."),
    )

    class Meta:
        model = Course
        fields = ["price", "category"]
