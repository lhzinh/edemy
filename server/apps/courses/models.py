from core.models import Base
from django.db import models
from django.utils.translation import gettext_lazy as _


class Category(Base):
    name = models.CharField(
        _("name"),
        unique=True,
        max_length=80,
        help_text=_("e.g. 'Web Development'. Must be unique."),
    )

    class Meta:
        verbose_name = _("category")
        verbose_name_plural = _("categories")

    def __str__(self):
        return self.name


class Course(Base):
    title = models.CharField(
        _("title"),
        unique=True,
        max_length=120,
        help_text=_("e.g. 'Django'. Must be unique."),
    )
    description = models.CharField(
        _("description"),
        max_length=125,
        blank=True,
        help_text=_("Short summary shown in course listings (max 125 characters)."),
    )
    price = models.DecimalField(
        _("price"),
        max_digits=10,
        decimal_places=2,
        default=0.00,
        help_text=_("Use 0 for a free course."),
    )
    category = models.ForeignKey(
        Category,
        verbose_name=_("category"),
        related_name="courses",
        on_delete=models.PROTECT,
        help_text=_("The category this course belongs to."),
    )

    class Meta:
        verbose_name = _("course")
        verbose_name_plural = _("courses")
        ordering = ["-date_created"]

    def __str__(self):
        return self.title


class Lesson(Base):
    subject = models.CharField(
        _("subject"), max_length=125, help_text=_("Must be unique within the course.")
    )
    content = models.TextField(
        _("content"), blank=True, help_text=_("Full lesson content.")
    )
    course = models.ForeignKey(
        Course,
        verbose_name=_("course"),
        related_name="lessons",
        on_delete=models.CASCADE,
        help_text=_("The course this lesson belongs to."),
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


class Learner(models.Model):
    """Anonymous player identified by a client-generated key."""

    key = models.UUIDField(_("learner key"), unique=True, db_index=True)
    xp = models.PositiveIntegerField(_("experience"), default=0)

    class Meta:
        verbose_name = _("learner")
        verbose_name_plural = _("learners")

    def __str__(self):
        return str(self.key)


class LessonProgress(models.Model):
    """Whether a learner has cleared a lesson, and the XP granted for it."""

    learner = models.ForeignKey(
        Learner,
        verbose_name=_("learner"),
        related_name="lesson_progress",
        on_delete=models.CASCADE,
    )
    lesson = models.ForeignKey(
        "courses.Lesson",
        verbose_name=_("lesson"),
        related_name="play_progress",
        on_delete=models.CASCADE,
    )
    cleared = models.BooleanField(_("cleared"), default=False)
    xp_awarded = models.PositiveIntegerField(_("xp awarded"), default=0)

    class Meta:
        verbose_name = _("lesson progress")
        verbose_name_plural = _("lesson progress")
        constraints = [
            models.UniqueConstraint(
                fields=["learner", "lesson"],
                name="unique_learner_lesson",
            )
        ]

    def __str__(self):
        return f"{self.learner_id}:{self.lesson_id}"
