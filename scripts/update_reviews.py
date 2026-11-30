"""Fetch Silver Saw's current Google rating and review count and save them to data/reviews.json.

Run weekly by .github/workflows/update-reviews.yml. Needs a Google Places API (New) key in the
GOOGLE_PLACES_API_KEY environment variable. Uses only the Python standard library.
"""

import json
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path

# Google place ID of the "Silver Saw" listing (built from the 0xcc0784d5e1c51c3:0xa12683a245721c22
# part of the Maps link). It's a service-area listing, so Text Search doesn't return it; looking it up
# directly by ID always gets exactly this business.
PLACE_ID = "ChIJw1EcXk14wAwRIhxyRaKDJqE"
OUT_FILE = Path(__file__).resolve().parent.parent / "data" / "reviews.json"


def main() -> None:
    # Strip whitespace and any byte-order mark that can sneak in when the secret is set from Windows.
    key = (os.environ.get("GOOGLE_PLACES_API_KEY") or "").strip().lstrip("﻿").strip()
    if not key:
        sys.exit("GOOGLE_PLACES_API_KEY is not set (add it under the repo's Settings > Secrets > Actions).")

    req = urllib.request.Request(
        f"https://places.googleapis.com/v1/places/{PLACE_ID}",
        headers={
            "X-Goog-Api-Key": key,
            "X-Goog-FieldMask": "id,displayName,rating,userRatingCount",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            match = json.load(resp)
    except urllib.error.HTTPError as err:
        sys.exit(f"Google Places API error {err.code}: {err.read().decode(errors='replace')}")

    count = int(match.get("userRatingCount", 0))
    rating = round(float(match["rating"]), 1) if count and "rating" in match else None
    data = {"rating": rating, "count": count}

    OUT_FILE.parent.mkdir(parents=True, exist_ok=True)
    OUT_FILE.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
    print(f"Place {match.get('id')}: rating={rating}, reviews={count} -> {OUT_FILE.name}")


if __name__ == "__main__":
    main()
