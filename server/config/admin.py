from chartjs.views.lines import BaseLineChartView
from django.contrib import admin
from django.template.response import TemplateResponse
from django.urls import path, reverse
from django.utils.translation import gettext_lazy as _


class AdminSite(admin.AdminSite):
    site_title = _("Edemy Administration")
    site_brand = _("Edemy")
    site_header = _("Edemy")
    index_title = _("Welcome to Edemy Portal")

    def get_app_list(self, request, app_label=None):
        """
        Return a sorted list of all the installed apps that have been
        registered in this site.
        """
        app_list = super().get_app_list(request)
        app_list += [
            {
                "name": _("Statistics"),
                "app_label": "statistics",
                "app_url": reverse("admin:statistics"),
                "has_module_perms": True,
                "models": [
                    {
                        "name": _("Statistics"),
                        "object_name": "statistics",
                        "perms": {"view": True},
                        "admin_url": reverse("admin:statistics"),
                        "add_url": None,
                        "view_only": True,
                    }
                ],
            }
        ]
        return app_list

    def get_urls(self):
        urls = [
            path(
                "statistics/",
                self.admin_view(self.statistics, cacheable=True),
                name="statistics",
            ),
            path(
                "chartJSON",
                self.admin_view(self.LineChartJSONView.as_view()),
                name="line_chart_json",
            ),
        ] + super().get_urls()
        return urls

    def statistics(self, request, extra_context=None):
        context = dict(
            **self.each_context(request),
            title=_("Statistics"),
            **(extra_context or {}),
        )
        return TemplateResponse(request, "admin/statistics.html", context)

    class LineChartJSONView(BaseLineChartView):
        def get_labels(self):
            """Return 7 labels for the x-axis."""
            return ["January", "February", "March", "April", "May", "June", "July"]

        def get_providers(self):
            """Return names of datasets."""
            return ["Central", "Eastside", "Westside"]

        def get_data(self):
            """Return 3 datasets to plot."""

            return [
                [75, 44, 92, 11, 44, 95, 35],
                [41, 92, 18, 3, 73, 87, 92],
                [87, 21, 94, 3, 90, 13, 65],
            ]
