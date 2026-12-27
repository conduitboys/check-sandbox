"""Turn a hostname people type into the form DNS uses."""

import idna


def to_dns(name: str) -> str:
    return idna.encode(name.strip().lower(), uts46=True).decode("ascii")
