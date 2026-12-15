from enum import StrEnum


class RecordStatus(StrEnum):
    ACTIVE = "active"
    ARCHIVED = "archived"


class ProjectTheme(StrEnum):
    SCI_FI = "sci-fi"
    FANTASY = "fantasy"
