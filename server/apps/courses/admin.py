from courses.models import Category, Course, Lesson
from django.contrib import admin


class CategoryAdmin(admin.ModelAdmin):
    list_display = ["id", "name", "is_active", "date_created"]


class CourseAdmin(admin.ModelAdmin):
    list_select_related = ["category"]


class LessonAdmin(admin.ModelAdmin):
    list_select_related = ["course"]


admin.site.register(Category)
admin.site.register(Course, CourseAdmin)
admin.site.register(Lesson, LessonAdmin)
