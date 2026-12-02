import pytest
from django.urls import reverse

from .factories import CategoryFactory, CourseFactory

pytestmark = pytest.mark.django_db


class TestCategoryViewSet:
    url = reverse("category-list")

    def test_list(self, api_client):
        CategoryFactory.create_batch(5)
        response = api_client.get(self.url)
        assert response.status_code == 200
        assert len(response.json()) == 5


class TestCourseViewSet:
    url = reverse("course-list")

    def test_list(self, api_client):
        CourseFactory.create_batch(5)
        response = api_client.get(self.url)
        assert response.status_code == 200
        assert len(response.json()) == 5

    def test_retrieve(self, api_client):
        course = CourseFactory(is_active=True)
        url = reverse("course-detail", kwargs={"pk": course.id})
        response = api_client.get(url)
        assert response.status_code == 200
