from courses.models import Category, Course
from django.core.management.base import BaseCommand
from django.utils import timezone
from django.utils.text import slugify

year = timezone.localtime(timezone.now()).year


class Command(BaseCommand):
    help = "Seeds the database with sample"

    def handle(self, *args, **options):
        # Create categories
        categories = [
            Category(slug=slugify(name, allow_unicode=True), name=name)
            for name in ["Web Development", "Frameworks", "Languages / Platforms"]
        ]
        Category.objects.bulk_create(categories)

        # Create courses
        courses = [
            Course(
                # pyrefly: ignore[bad-specialization]
                slug=slugify(course["title"], allow_unicode=True),
                title=course["title"],
                category=course["category"],
            )
            for course in [
                {
                    "title": "API Design",
                    "description": "Step by step guide to learn how to design and build robust APIs.",
                    "category": categories[0],
                },
                {
                    "title": "GraphQL",
                    "description": f"Step by step guide to learn GraphQL in {year}.",
                    "category": categories[0],
                },
                {
                    "title": "WordPress",
                    "description": f"Step by step guide to becoming a WordPress Developer in {year}.",
                    "category": categories[0],
                },
                {
                    "title": "React",
                    "description": f"Everything that is there to learn about React and the ecosystem in {year}.",
                    "category": categories[1],
                },
                {
                    "title": "Django",
                    "description": f"Step-by-step guide to becoming a Django Developer in {year}.",
                    "category": categories[1],
                },
                {
                    "title": "Next.js",
                    "description": "Learn everything you need to master Next.js",
                    "category": categories[1],
                },
                {
                    "title": "Python",
                    "description": f"Step by step guide to becoming a Python developer in {year}.",
                    "category": categories[2],
                },
                {
                    "title": "Java",
                    "description": f"Step by step guide to becoming a Java developer in {year}.",
                    "category": categories[2],
                },
                {
                    "title": "Go",
                    "description": f"Step by step guide to becoming a Go developer in {year}.",
                    "category": categories[2],
                },
            ]
        ]
        Course.objects.bulk_create(courses)

        self.stdout.write(self.style.SUCCESS("Successfully seeded the database."))
