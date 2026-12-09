from django.db import models


class Manager(models.Manager):
    def all(self):
        return super().get_queryset().filter(is_active=True)
