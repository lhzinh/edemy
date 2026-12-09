from rest_framework.pagination import LimitOffsetPagination


class Pagination(LimitOffsetPagination):
    def get_paginated_response(self, data):
        res = super().get_paginated_response(data)
        # res["per_page"] = self.default_limit
        return res
