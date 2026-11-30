import pytest

pytestmark = pytest.mark.django_db


class TestUsers:
    def test_user(self, user):
        assert user.is_active
        assert user.username == "testuser"
