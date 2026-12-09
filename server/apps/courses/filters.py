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
    latest = filters.NumberFilter(
        label=_("Latest"),
        method="filter_latest",
        help_text=_("Only the N newest courses."),
        min_value=1,
    )

    class Meta:
        model = Course
        fields = ["price", "category", "latest"]

    def filter_latest(self, queryset, field_name, value):
        ids = queryset.order_by("-date_created").values_list("id", flat=True)[
            : int(value)
        ]
        return queryset.filter(id__in=list(ids)).order_by("-date_created")
