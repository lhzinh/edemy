import pytest

pytestmark = pytest.mark.django_db


class TestCourseModel:
    @pytest.mark.parametrize("course__title", ["Python"])
    @pytest.mark.parametrize("category__name", ["Languages / Platforms"])
    def test_parametrize(self, course):
        assert course.title == "Python"
        assert course.category.name == "Languages / Platforms"
