"""Package for database models."""

from importlib import import_module
from pkgutil import walk_packages


def discover_models() -> None:
    """Import model modules so their declarative classes register with SQLAlchemy."""
    for module in walk_packages(__path__, prefix=f"{__name__}."):
        import_module(module.name)
