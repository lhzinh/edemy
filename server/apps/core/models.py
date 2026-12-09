from core.fields import UUIDExtractTimestamp, UUIDv7
from core.managers import Manager
from django.db import models
from django.utils.text import slugify
from django.utils.translation import gettext_lazy as _


class PrimaryKey(models.Model):
    id = models.UUIDField(db_default=UUIDv7(), primary_key=True)

    class Meta:
        abstract = True


class TimeStamp(models.Model):
    date_created = models.GeneratedField(
        expression=UUIDExtractTimestamp("id"),
        output_field=models.DateTimeField(),
        db_persist=True,
        verbose_name=_("date created"),
    )
    date_updated = models.DateTimeField(_("date updated"), auto_now=True)

    class Meta:
        abstract = True


class Base(PrimaryKey, TimeStamp):
    fields = ("name", "title", "subject")
    slug = models.SlugField(
        _("slug"),
        unique=True,
        db_index=True,
        help_text=_("URL-friendly identifier, e.g. 'web-development'. Must be unique."),
    )
    is_active = models.BooleanField(
        _("active"),
        default=True,
        db_index=True,
        help_text=_("Uncheck to hide this entity from the site without deleting it."),
    )

    objects = Manager()

    class Meta:
        abstract = True

    def save(self, *args, **kwargs):
        source = next(
            (str(v) for f in self.fields if (v := getattr(self, f, None))),
            "",
        )
        self.slug = slugify(source, allow_unicode=True)
        if (update_fields := kwargs.get("update_fields")) is not None and not set(
            self.fields
        ).isdisjoint(update_fields):
            kwargs["update_fields"] = {"slug"}.union(update_fields)
        super().save(*args, **kwargs)
