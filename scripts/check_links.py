#!/usr/bin/env python3
"""One-off: from GitHub's machines (which can reach the whole web), report whether the addresses Lyceum relies on work."""
import re, sys, urllib.request, urllib.error

UA = "Mozilla/5.0 (compatible; Lyceum-linkcheck/1.0)"


def get(url, limit=300000):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "en", "Cookie": "CONSENT=YES+1"})
    try:
        with urllib.request.urlopen(req, timeout=25) as r:
            return r.status, r.geturl(), r.read(limit).decode("utf-8", "ignore")
    except urllib.error.HTTPError as e:
        return e.code, url, ""
    except Exception as e:
        return 0, url, str(e)[:80]


def title(body):
    m = re.search(r"<title[^>]*>(.*?)</title>", body, re.I | re.S)
    return re.sub(r"\s+", " ", m.group(1)).strip()[:80] if m else ""


def line(label, url, extra=""):
    print(f"{label:34} {url[:70]}  {extra}", flush=True)


print("== A. YouTube feeds: channel title, newest video")
for name, cid in [("PewDiePie", "UC-lHJZR3Gqxm24_Vd_AJ5Yw"), ("Sidemen", "UCDogdKl7t7NHzQ95aEwkdMw"),
                  ("Linus Tech Tips", "UCXuqSBlHAE6Xw-yeJA0Tunw"), ("Mrwhosetheboss", "UCMiJRAwDNSNzuYeN2uWa0pA")]:
    st, _, body = get("https://www.youtube.com/feeds/videos.xml?channel_id=" + cid)
    t = re.findall(r"<title>(.*?)</title>", body)
    line(name, cid, f"HTTP {st} | " + (f"feed='{t[0]}' newest='{t[1][:50]}'" if len(t) > 1 else body[:60]))
for handle in ("@PewDiePie", "@Sidemen", "@LinusTechTips", "@Mrwhosetheboss"):
    st, _, body = get("https://www.youtube.com/" + handle)
    ids = set(re.findall(r"channel_id=(UC[\w-]{22})", body)) | set(re.findall(r'"externalId":"(UC[\w-]{22})"', body))
    line("handle " + handle, handle, f"HTTP {st} | channel ids: {sorted(ids)[:2]}")

print("\n== B. Ticket search pages (looking for 'foo fighters')")
for name, url in [("Ticketek", "https://premier.ticketek.com.au/search/SearchResults.aspx?k=foo+fighters"),
                  ("Moshtix", "https://www.moshtix.com.au/v2/search?query=foo+fighters"),
                  ("Oztix", "https://www.oztix.com.au/search?q=foo+fighters")]:
    st, final, body = get(url)
    line(name, url, f"HTTP {st} | final={final[:60]} | title='{title(body)}' | mentions foo fighters: {'foo fighters' in body.lower()}")

print("\n== C. Cinema and ticketing sites")
for url in ["https://www.hoyts.com.au/", "https://imaxmelbourne.com.au/", "https://villagecinemas.com.au/",
            "https://www.palacecinemas.com.au/", "https://in.bookmyshow.com/explore/movies-mumbai",
            "https://www.pvrcinemas.com/", "https://www.cinepolisindia.com/", "https://district.in/", "https://insider.in/mumbai"]:
    st, final, body = get(url)
    line("site", url, f"HTTP {st} | final={final[:50]} | title='{title(body)}'")

print("\n== D. News sites: feed addresses they advertise (link rel=alternate)")
for url in ["https://www.broadsheet.com.au/melbourne", "https://www.timeout.com/melbourne", "https://themusic.com.au/",
            "https://beat.com.au/", "https://concreteplayground.com/melbourne", "https://www.chortle.co.uk/",
            "https://au.rollingstone.com/", "https://rollingstoneindia.com/", "https://musicfeeds.com.au/",
            "https://www.nme.com/", "https://indianexpress.com/section/india/"]:
    st, final, body = get(url)
    feeds = re.findall(r'<link[^>]+type=["\']application/(?:rss|atom)\+xml["\'][^>]*>', body, re.I)
    hrefs = [re.search(r'href=["\']([^"\']+)', f).group(1) for f in feeds if re.search(r'href=["\']([^"\']+)', f)]
    line("site", url, f"HTTP {st} | feeds: {hrefs[:3] or 'none advertised'}")
