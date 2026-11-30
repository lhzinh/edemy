from django.contrib.auth.models import AbstractUser
from django.db import models
from django.utils.translation import gettext_lazy as _


class User(AbstractUser):
    """
    Users within the Django authentication system are represented by this
    model.

    Username and password are required. Other fields are optional.
    """

    email = models.EmailField(
        verbose_name=_("email address"), unique=True, db_index=True
    )

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["username"]

    class Meta(AbstractUser.Meta):
        indexes = [models.Index(fields=["email", "is_active"])]

    def __str__(self):
        return self.get_full_name() or self.email
