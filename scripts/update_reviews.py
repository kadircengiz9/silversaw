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

# The Google Maps listing is identified by its CID (the 0x...:0xa12683a245721c22 part of the
# Maps link, converted to decimal). Matching on it makes sure we never pick up another business.
LISTING_CID = "11612113422194449442"
SEARCH_TEXT = "Silver Saw"
LAT, LNG = 27.8502082, -82.2751072  # from the Google Maps link
OUT_FILE = Path(__file__).resolve().parent.parent / "data" / "reviews.json"


def main() -> None:
    # Strip whitespace and any byte-order mark that can sneak in when the secret is set from Windows.
    key = (os.environ.get("GOOGLE_PLACES_API_KEY") or "").strip().lstrip("﻿").strip()
    if not key:
        sys.exit("GOOGLE_PLACES_API_KEY is not set (add it under the repo's Settings > Secrets > Actions).")

    body = {
        "textQuery": SEARCH_TEXT,
        "locationBias": {"circle": {"center": {"latitude": LAT, "longitude": LNG}, "radius": 50000.0}},
    }
    req = urllib.request.Request(
        "https://places.googleapis.com/v1/places:searchText",
        data=json.dumps(body).encode(),
        method="POST",
        headers={
            "Content-Type": "application/json",
            "X-Goog-Api-Key": key,
            "X-Goog-FieldMask": "places.id,places.displayName,places.googleMapsUri,places.rating,places.userRatingCount",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            places = json.load(resp).get("places", [])
    except urllib.error.HTTPError as err:
        sys.exit(f"Google Places API error {err.code}: {err.read().decode(errors='replace')}")

    match = next((p for p in places if f"cid={LISTING_CID}" in p.get("googleMapsUri", "")), None)
    if match is None:
        found = "\n".join(f"  - {p.get('displayName', {}).get('text')}  {p.get('googleMapsUri')}" for p in places)
        sys.exit(f"Could not find the Silver Saw listing (cid={LISTING_CID}) in the results:\n{found or '  (none)'}")

    count = int(match.get("userRatingCount", 0))
    rating = round(float(match["rating"]), 1) if count and "rating" in match else None
    data = {"rating": rating, "count": count}

    OUT_FILE.parent.mkdir(parents=True, exist_ok=True)
    OUT_FILE.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
    print(f"Place {match.get('id')}: rating={rating}, reviews={count} -> {OUT_FILE.name}")


if __name__ == "__main__":
    main()
