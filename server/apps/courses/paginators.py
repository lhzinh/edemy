from core.paginators import Pagination


class LargeResultsSetPagination(Pagination):
    default_limit = 100


class StandardResultsSetPagination(Pagination):
    default_limit = 10
