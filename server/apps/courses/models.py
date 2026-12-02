from core.models import Base
from django.db import models
from django.utils.translation import gettext_lazy as _


class Category(Base):
    name = models.CharField(_("name"), unique=True, max_length=80)

    class Meta:
        verbose_name = _("category")
        verbose_name_plural = _("categories")

    def __str__(self):
        return self.name


class Course(Base):
    title = models.CharField(_("title"), unique=True, max_length=120)
    description = models.CharField(_("description"), max_length=125, blank=True)
    price = models.DecimalField(
        _("price"), max_digits=10, decimal_places=2, default=0.00
    )
    category = models.ForeignKey(
        Category,
        verbose_name=_("category"),
        related_name="courses",
        on_delete=models.PROTECT,
    )

    class Meta:
        verbose_name = _("course")
        verbose_name_plural = _("courses")

    def __str__(self):
        return self.title


class Lesson(Base):
    subject = models.CharField(_("subject"), max_length=125)
    content = models.TextField(_("content"), blank=True)
    course = models.ForeignKey(
        Course,
        verbose_name=_("course"),
        related_name="lessons",
        on_delete=models.CASCADE,
    )

    class Meta:
        verbose_name = _("lesson")
        verbose_name_plural = _("lessons")
        constraints = [
            models.UniqueConstraint(
                fields=["course", "subject"], name="unique_course_lesson"
            )
        ]

    def __str__(self):
        return self.subject
