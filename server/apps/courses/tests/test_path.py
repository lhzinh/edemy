import pytest
from courses.models import Lesson
from courses.tests.factories import CourseFactory
from django.urls import reverse

from courses.models import Learner, LessonProgress

pytestmark = pytest.mark.django_db

LEARNER = "11111111-1111-4111-8111-111111111111"


def path_url(slug):
    """Build the versioned course path URL."""
    return reverse("course-path", kwargs={"version": "v1", "slug": slug})


class TestCoursePath:
    def test_orders_lessons_and_unlocks_only_the_first(self, api_client):
        """A new learner sees lessons in creation order, with only the first ready."""
        course = CourseFactory()
        first = Lesson.objects.create(
            subject="Intro", content="Start here.", course=course
        )
        second = Lesson.objects.create(
            subject="Next", content="Keep going.", course=course
        )

        response = api_client.get(path_url(course.slug), HTTP_X_LEARNER_KEY=LEARNER)

        assert response.status_code == 200
        body = response.json()
        assert body["total_xp"] == 0
        assert [item["slug"] for item in body["lessons"]] == [first.slug, second.slug]
        assert [item["subject"] for item in body["lessons"]] == ["Intro", "Next"]
        assert [item["state"] for item in body["lessons"]] == ["ready", "locked"]

    def test_cleared_lesson_unlocks_the_next_and_reports_xp(self, api_client):
        """Clearing a lesson marks it cleared, opens the next node, and reports XP."""
        course = CourseFactory()
        first = Lesson.objects.create(
            subject="Intro", content="Start here.", course=course
        )
        second = Lesson.objects.create(
            subject="Next", content="Keep going.", course=course
        )
        third = Lesson.objects.create(subject="Last", content="Finish.", course=course)
        learner = Learner.objects.create(key=LEARNER, xp=20)
        LessonProgress.objects.create(
            learner=learner, lesson=first, cleared=True, xp_awarded=20
        )

        response = api_client.get(path_url(course.slug), HTTP_X_LEARNER_KEY=LEARNER)

        assert response.status_code == 200
        body = response.json()
        assert body["total_xp"] == 20
        assert [item["slug"] for item in body["lessons"]] == [
            first.slug,
            second.slug,
            third.slug,
        ]
        assert [item["state"] for item in body["lessons"]] == [
            "cleared",
            "ready",
            "locked",
        ]
