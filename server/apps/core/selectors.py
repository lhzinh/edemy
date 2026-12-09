from django.db import models


class BaseRepository:
    def __init__(self, model: type[models.Model]):
        self.model = model

    def all(self):
        return self.model.objects.all()

    def with_pk(self, obj_id):
        return self.model.objects.filter(pk=obj_id).first()

    def create(self, **kwargs):
        return self.model.objects.create(**kwargs)

    def update(self, obj_id, **kwargs):
        obj = self.with_pk(obj_id)
        if obj is None:
            return None
        for key, value in kwargs.items():
            setattr(obj, key, value)
        obj.save(update_fields=list(kwargs))
        return obj

    def delete(self, obj_id):
        obj, _ = self.model.objects.filter(pk=obj_id).delete()
        return obj > 0
