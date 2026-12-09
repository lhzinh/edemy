from core.selectors import BaseRepository
from courses.models import Category, Course


class CategorySelector(BaseRepository):
    def __init__(self):
        super().__init__(Category)


class CourseSelector(BaseRepository):
    def __init__(self):
        super().__init__(Course)

    def all(self):
        return super().all().order_by("-date_created")
