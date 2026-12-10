from accounts.models import User
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin


class UserAdmin(BaseUserAdmin):
    list_display = BaseUserAdmin.list_display + ("is_active",)


admin.site.register(User, UserAdmin)
