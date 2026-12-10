from django.contrib import admin
from django.utils.translation import gettext_lazy as _


class AdminSite(admin.AdminSite):
    site_title = _("Edemy Administration")
    site_brand = _("Edemy")
    site_header = _("Edemy")
    index_title = _("Welcome to Edemy Portal")
    