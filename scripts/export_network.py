"""Join graph geography and dated feature observations to one reusable frame per year."""
from collections import Counter, defaultdict

FIRST_YEAR = 1800
MALAYSIAN_BORNEO_FIRST_FEATURE_YEAR = 1964
REFERENCES_IN_PLACE_OF_DATED_BOUNDARIES = {
    # Rival Liberal and Miguelist governments divided the mainland during these years.
    "235": ((1832, 1833), ("PRT",)),
    # The outlines omit Eastern Rumelia after effective union and parts of wartime Dobruja.
    "355": ((1885, *range(1916, 1920)), ("BGR",)),
    # The December treaty timestamp precedes the Havana transfer in January 1899.
    "40": ((1898,), ("CUB",)),
    # The pinned Nicaragua outline includes the separately administered Mosquito Reserve.
    "93": (range(1886, 1894), ("NIC",)),
    # The early colonial outline already uses the boundary established by the 1899 award.
    "110": (range(1886, 1899), ("GUY",)),
    # This outline combines separately administered mandate states and omits Alexandretta.
    "652": (range(1920, 1939), ("SYR",)),
    # Sweden and Norway retained separate national institutions under the shared sovereign.
    "380": (range(1816, 1905), ("SWE", "NOR")),
    # Early French Congo geometry combines jurisdictions and changes extent before 1906.
    "484": (range(1886, 1906), ("COG",)),
    # The publisher reuses the independent outline while early colonial boundaries were forming.
    "438": (range(1894, 1919), ("GIN",)),
    # A larger publisher outline appears during the settlement and colonial consolidation.
    "434": ((1898, 1899), ("BEN",)),
    # Early Gold Coast geometry extends beyond the coastal source. The 1956 outline anticipates union.
    "452": ((*range(1886, 1919), 1956), ("GHA",)),
    # Singapore has a separate institutional series while in the federation.
    "820": (range(1963, 1965), ("MYS", "SGP")),
    # The prewar national outline spans several separately governed wartime areas.
    "290": (range(1939, 1945), ("POL",)),
    # The pinned UK institutional scope includes Ireland after the treaty-date geometry changes.
    "200": (range(1921, 1924), ("GBR",)),
    # The French protectorate outline at year-end 1942 covers rival military administrations.
    "616": ((1942,), ("TUN",)),
    # Romania’s published institutional geography differs from the pinned settlement and wartime shapes.
    "360": ((1918, 1919, *range(1940, 1948)), ("ROU",)),
    # The same outline spans overlapping revolutionary and wartime administrations.
    "840": ((1898, 1899, 1942, 1943, 1944), ("PHL",)),
    # The protectorate outline retains western districts transferred to Thai rule during the war.
    "811": (range(1941, 1947), ("KHM",)),
    # The modern-size 1889 outline predates the civil colony. The same geometry
    # omits adjoining districts of the later Eritrea Governorate.
    "531": ((1889, *range(1936, 1941)), ("ERI",)),
}
METHOD = "https://github.com/pabloriera/glolitics/blob/main/docs/government-network.md"
SOURCES = {
    "cshapes": ["CShapes 2.0", "https://icr.ethz.ch/data/cshapes/", "CC BY-NC-SA 4.0"],
    "europe": ["CShapes-Europe", "https://icr.ethz.ch/data/cshapes/", "CC BY-NC-SA 4.0"],
    "reference": ["Natural Earth v5.1.2", "https://github.com/nvkelso/natural-earth-vector/tree/v5.1.2/geojson", "Public domain"],
    "vdem": ["V-Dem Country-Year v16", "https://www.v-dem.net/documents/70/codebook_v16.pdf", "CC BY-SA 4.0"],
    "lied": ["Lexical Index of Electoral Democracy v6.9", "https://doi.org/10.7910/DVN/WPKNIT", "CC0 1.0"],
    "gli": ["Global Leader Ideology", "https://doi.org/10.7910/DVN/RTLDXF", "CC0 1.0"],
    "parlgov": ["ParlGov state–market positions", "https://doi.org/10.7910/DVN/2VZ5ZC", "CC0 1.0"],
    "policy": ["Glolitics government programme", "https://github.com/pabloriera/glolitics/blob/main/docs/political-compass.md", "Source-specific"],
    "estimate": ["Glolitics compass estimation method", "https://github.com/pabloriera/glolitics/blob/main/docs/compass-estimates.md", "Source-specific"],
}
FEATURES = (
    ("economic", "Economic left–right", -1, 1, "Left", "Right", "compass"),
    ("authority", "Liberty–authority", -1, 1, "Liberty", "Authority", "compass"),
    ("civil-liberties", "Civil liberties", 0, 1, "Weaker", "Stronger", "vdem"),
    ("judicial-checks", "Judicial checks", 0, 1, "Weaker", "Stronger", "vdem"),
    ("legislative-checks", "Legislative checks", 0, 1, "Weaker", "Stronger", "vdem"),
    ("equal-protection", "Equal protection", 0, 1, "Weaker", "Stronger", "vdem"),
    ("freedom-from-forced-labor-men", "Freedom from forced labor, men", 0, 1, "Weaker", "Stronger", "vdem"),
    ("freedom-from-forced-labor-women", "Freedom from forced labor, women", 0, 1, "Weaker", "Stronger", "vdem"),
    ("electoral-index", "Electoral democracy", 0, 1, "Lower", "Higher", "lied"),
    ("political-liberties", "Political liberties", 0, 1, "Absent", "Present", "lied"),
    ("sovereignty", "Sovereignty", 0, 1, "Non-sovereign", "Sovereign", "lied"),
    ("elected-executive", "Electoral executive selection", 0, 1, "Absent", "Present", "lied"),
    ("elected-legislature", "Elected legislature", 0, 1, "Absent", "Present", "lied"),
    ("competitive-elections", "Competitive elections", 0, 1, "Absent", "Present", "lied"),
    ("male-suffrage", "Broad male citizen suffrage", 0, 1, "Absent", "Present", "lied"),
    ("female-suffrage", "Broad female citizen suffrage", 0, 1, "Absent", "Present", "lied"),
)


def replacement_reference_units(code, year):
    years, units = REFERENCES_IN_PLACE_OF_DATED_BOUNDARIES.get(code, ((), ()))
    return units if year in years else ()


def seat_timeline(records):
    index = defaultdict(dict)
    for row in records:
        for year in range(row["from"], row["through"] + 1):
            if year in index[row["unit"]]:
                raise ValueError(f"Conflicting government seats for {row['unit']}, {year}")
            index[row["unit"]][year] = row
    return index


def upper_volta_reference(year):
    # Dated French West African territories usually cover the modern locator in these gaps.
    if 1895 <= year <= 1918:
        return ("Upper Volta districts before 1919",
                "This geographic reference covers districts with separate local or imperial authorities. "
                "The Upper Volta colony had not yet been established, and the reference has no government seat.")
    if 1932 <= year <= 1946:
        return ("Upper Volta districts under partition",
                "This geographic reference marks the territory affected by the September 1932 dissolution decree. "
                "Côte d’Ivoire, French Sudan and Niger administered different districts after the handovers, "
                "and the comparative sources have no common annual measure until reconstitution in 1947.")
    return None


def compass_values(unit, fallback):
    vectors, proofs = [], []
    for axis in ("x", "y"):
        measured = unit.get(axis)
        estimate = unit.get("m", {}).get(axis, fallback[axis])
        if measured:
            source = measured[1] if axis == "x" else "vdem"
            record = measured[2] if axis == "x" else measured[4]
            vectors.append(measured[0])
            proof = {"source": source, "scope": record, "strength": 1, "record": str(measured[3])}
            if source == "policy":
                proof["asOf"] = measured[4]
            elif source == "parlgov":
                proof["asOf"] = measured[5]
            proofs.append(proof)
        else:
            value, strength, evidence_key = estimate
            vectors.append(value)
            proofs.append({"source": "estimate", "strength": strength, "record": evidence_key})
    return vectors, proofs


def node(reading, features, fallback, year, unit, identifier, area, name, capital, point, geography, seat_info,
         institution_unit=None):
    return {"id": identifier, "area": area, "unit": unit, "label": name, "seat": capital,
            "point": point, "geography": geography, "seatSource": seat_info,
            **feature_record(reading, features, fallback, year, unit, institution_unit)}


def feature_record(reading, features, fallback, year, unit, institution_unit=None):
    measurements = reading.get(unit, {})
    if institution_unit and (authority := reading.get(institution_unit, {}).get("y")):
        measurements = {**measurements, "y": authority}
    vector, proof = compass_values(measurements, fallback)
    institution_unit = institution_unit or unit
    direct = {}
    for source in ("vdem", "lied"):
        row = features[source].get(str(year), {}).get(institution_unit)
        width = sum(feature[-1] == source for feature in FEATURES)
        if row:
            if len(row[-1]) != width:
                raise ValueError(f"Unexpected {source} feature count for {institution_unit}, {year}")
            vector.extend(row[-1])
            direct[source] = {"scope": row[0], "record": "/".join(str(item) for item in row[1:-1] if item is not None)}
        else:
            vector.extend([None] * width)
    if len(vector) != len(FEATURES) or any(value is not None and not feature[2] <= value <= feature[3]
                                          for value, feature in zip(vector, FEATURES)):
        raise ValueError(f"Invalid feature vector for {unit}, {year}")
    result = {"vector": vector, "compass": proof, "evidence": direct}
    if "economicAlternatives" in measurements:
        result["economicAlternatives"] = measurements["economicAlternatives"]
    return result


def reviewed_series(rows, features):
    groups = defaultdict(dict)
    for row in rows:
        code = row["code"]
        institution_unit = row.get("institutionUnit", row["unit"])
        for year in range(row["from"], row["through"] + 1):
            vdem = features["vdem"].get(str(year), {}).get(institution_unit)
            lied = features["lied"].get(str(year), {}).get(institution_unit)
            if vdem and vdem[1] != row["vdem"]:
                raise ValueError(f"V-Dem identity changed for {institution_unit}, {year}")
            if lied and lied[1:3] != [row["cow"], row["vdem"]]:
                raise ValueError(f"LIED identity changed for {institution_unit}, {year}")
            if row.get("geographyOnly") and (vdem or lied):
                raise ValueError(f"Observed series for geography-only join {institution_unit}, {year}")
            if vdem or lied or row.get("geographyOnly"):
                groups[year][code] = row
    return groups


def capital_override(seats, unit, year, label, seat, point, source):
    if (row := seats.get(unit, {}).get(year)):
        return row["label"], row["seat"], row["point"], {"title": row["title"], "url": row["url"]}
    return label, seat, point, {"source": source} if seat else None


def historical_label(code, year, label):
    if code == "6631":
        return ("West Bank and East Jerusalem under Jordanian military control" if year < 1950
                else "Jordanian administration in the West Bank and East Jerusalem")
    if code == "531" and 1886 <= year <= 1888:
        return "Italian coastal concessions at Assab"
    if code == "434":
        if 1895 <= year <= 1897:
            return "French Dahomey and dependencies, partial dated extent"
        if 1960 <= year <= 1974:
            return "Republic of Dahomey"
        if 1975 <= year <= 1989:
            return "People’s Republic of Benin"
    if code == "365":
        if year <= 1916:
            return "Russian Empire"
        if 1922 <= year <= 1990:
            return "Soviet Union"
        return "Russia"
    if code == "640":
        return "Ottoman Empire" if year <= 1921 else "Türkiye"
    if code == "750" and year < 1947:
        return "British India"
    return label


def attach_reviews(record, selections, decisions):
    if not selections:
        return
    record["reviews"] = selections
    for column, (feature, *_, source) in enumerate(FEATURES[2:], start=2):
        identifier = selections.get(feature)
        if identifier and decisions[identifier]["method"] == "withhold":
            record.setdefault("withheldFeatures", {})[feature] = [record["vector"][column], source]
            record["vector"][column] = None


def export_network(territories, last_year, compass, priors, geography, features, timeline, aliases, decisions, reviews, write):
    seats = seat_timeline(timeline)
    reviewed = reviewed_series(aliases, features)
    iso_to_area = {area["iso"]: area["id"] for area in territories if area["iso"]}
    manifest = {"version": 1, "scope": [FIRST_YEAR, last_year], "anchor": "31 December",
                "features": FEATURES, "sources": SOURCES, "method": METHOD, "reviews": decisions}
    annual = {}
    for year in range(FIRST_YEAR, last_year + 1):
        reading = compass.get(str(year), {"units": {}, "gw": {}})
        geometry = geography["years"].get(str(year), {"nodes": [], "links": [], "covered": []})
        covered = set(geometry["covered"])
        nodes, links, dated = [], [], {}
        hungary_wartime_extent = 1938 <= year <= 1946
        hungary_foreground = 1816 <= year <= 1917 or hungary_wartime_extent
        for index in geometry["nodes"]:
            code, label, capital, point, _, _, source = geography["dated"][index]
            if references := replacement_reference_units(code, year):
                covered.difference_update(references)
                continue
            local = reviewed.get(year, {}).get(code)
            unit = reading["gw"].get(code) or (local["unit"] if local else None)
            if local:
                if unit != local.get("crosswalkUnit", local["unit"]):
                    raise ValueError(f"Conflicting historical series for {code}, {year}")
                unit = local["unit"]
            unmeasured_hungary_extent = code == "310" and hungary_wartime_extent
            if unmeasured_hungary_extent:
                unit = None
            area = local.get("area", "") if local else ""
            area = area or iso_to_area.get(unit, "")
            if area:
                covered.add(unit)
            name = historical_label(code, year, label) if source == "cshapes" else label
            if local and local.get("label"):
                name = local["label"]
            name, capital, point, seat_info = capital_override(seats, unit, year, name, capital, point, source)
            identifier = dated[index] = f"gw:{code}"
            if code == "550":
                capital = "Salisbury (now Harare)"
                seat_info = {"title": "Britannica · Capital of the Federation of Rhodesia and Nyasaland",
                             "url": "https://www.britannica.com/place/Federation-of-Rhodesia-and-Nyasaland"}
            institution_unit = local.get("institutionUnit") if local else None
            result = node(reading["units"], features, priors[year], year, unit, identifier, area, name, capital, point,
                          source, seat_info, institution_unit)
            if institution_unit:
                result["institutionUnit"] = institution_unit
            if local:
                result["seriesNote"] = [local["scope"], METHOD.rsplit("/", 1)[0] + "/" + local["history"]]
            if unmeasured_hungary_extent:
                result["label"] = "Hungary dated extent including wartime territorial changes"
                result["seriesNote"] = [
                    "V-Dem excludes the temporarily annexed territories. The separately labeled Hungary geographic reference carries the scoped observations. This dated outline preserves CShapes geography and adjacency.",
                    METHOD.rsplit("/", 1)[0] + "/hungary-compass-review.md",
                ]
            if code == "6631":
                note = (
                    "The dated outline includes East Jerusalem. The native West Bank institutional observation for 1948–1949 excludes East Jerusalem and is documented separately."
                    if year < 1950 else
                    "The West Bank and East Jerusalem had separate administrative records during the union. The Jordan country-year series includes the West Bank for this period. The broader national reading is documented on the Jordan node."
                )
                result["seriesNote"] = [note, METHOD.rsplit("/", 1)[0] + "/jordan-history.md"]
            if unmeasured_hungary_extent or code == "6631":
                result["vector"] = [None] * len(FEATURES)
                result["compass"] = [None, None]
            nodes.append(result)
        links.extend([dated[left], dated[right], geography["dated"][left][-1]]
                     for left, right in geometry["links"] if left in dated and right in dated)

        # The dated Somali national extent includes Somaliland's reference location.
        # From 1991 the separate institutional source supports a selectable node there.
        if year >= 1991 and "y" in reading["units"].get("SOL", {}):
            covered.discard("SOL")
        # The imperial outline covers Finland, whose Grand Duchy institutions have a separate series.
        if 1816 <= year <= 1916 and "y" in reading["units"].get("FIN", {}):
            covered.discard("FIN")
        # The Siamese outline covers the locator for separately governed Lao kingdoms.
        if 1886 <= year <= 1892:
            covered.discard("LAO")
        # A combined dated outline includes areas outside the northern Viet Nam source series.
        if (1945 <= year <= 1953 or year == 1975) and "y" in reading["units"].get("VNM", {}):
            covered.discard("VNM")
        if year < 1946:
            # Separate dated Borneo shapes cover the modern locator for Malaysia.
            covered.discard("MYS")
        if hungary_foreground:
            covered.discard("HUN")
        # Imperial boundaries cover separately assessed Polish territories and institutions.
        if 1816 <= year <= 1917:
            covered.discard("POL")
        # V-Dem records separate Byelorussian and Tajik SSR institutions before their independent outlines.
        if year == 1990:
            covered.difference_update(("BLR", "TJK"))
        # The Ottoman outline includes the local provinces and the post-Ottoman administration.
        if year <= 1919:
            covered.difference_update(("SYR", "JOR"))
        # Separate Irish institutions have a coded series before the treaty-date polygon.
        if 1919 <= year <= 1920:
            covered.discard("IRL")
        # The earlier covered locator has a separate company or provisional Uganda scope.
        if 1891 <= year <= 1893:
            covered.discard("UGA")
        # Wallachia and the united principalities have observations before the first dated Romania polygon.
        if 1816 <= year <= 1878:
            covered.discard("ROU")
        # The unified kingdom has an annual observation one year before its first sourced polygon.
        if year == 1861:
            covered.discard("ITA")
        # Italy's national outline surrounds the independent enclave established in 1929.
        if year >= 1929:
            covered.discard("VAT")
        volta_reference = upper_volta_reference(year)
        if volta_reference:
            covered.discard("BFA")
        nyasaland_reference = 1953 <= year <= 1963
        if nyasaland_reference:
            covered.discard("MWI")
        # Senegal's independent institutional series covers only its component of the Federation.
        if year == 1959:
            covered.discard("SEN")
        bengal_reference = 1886 <= year <= 1970
        if bengal_reference:
            # Preserve the larger British Indian or Pakistani geometry and expose the eastern reference.
            covered.discard("BGD")
        early_greek_reference = year <= 1828
        if early_greek_reference:
            # The Ottoman geometry overlaps a separately observed revolutionary jurisdiction.
            covered.discard("GRC")
        if year <= 1878:
            # An imperial outline still covers the locator for these provincial and transitional authorities.
            covered.discard("BGR")
        # V-Dem also measures Eritrea separately within this Ethiopian extent.
        eritrea_overlay = 1952 <= year <= 1992
        # The small Assab polygon does not represent the surrounding jurisdictions.
        assab_scope = 1886 <= year <= 1888
        if eritrea_overlay or assab_scope:
            covered.discard("ERI")
        northern_korea_reference = year <= 1944
        if northern_korea_reference:
            # The peninsula-wide outline and institutional series have a broader historical scope.
            covered.discard("PRK")
        serbian_reference = year <= 1878 or 1941 <= year <= 1944 or 1990 <= year <= 1992 or 1998 <= year <= 2007
        kosovo_reference = 1999 <= year <= 2007
        if serbian_reference:
            covered.discard("SRB")
        if kosovo_reference:
            covered.discard("KOS")
        azerbaijan_reference = year <= 1990
        if azerbaijan_reference:
            # Historical polygons for Russia and the Soviet Union include the Azerbaijani locator.
            covered.discard("AZE")
        references = set(geography["references"]) - covered
        for key in sorted(references):
            area, label, capital, point, locator = geography["references"][key]
            if year < 2020:
                capital, point = None, locator
            label, capital, point, seat_info = capital_override(seats, key, year, label, capital, point, "reference")
            result = node(reading["units"], features, priors[year], year, key, f"ref:{key}", area, label, capital, point,
                          "reference", seat_info)
            if key == "CUB" and year == 1898:
                result["label"] = "Cuba geographic reference during the 1898 transfer"
                result["seriesNote"] = [
                    "The dated outline switches at the 10 December Treaty of Paris. The Havana handover took place on 1 January 1899. "
                    "Spanish, United States and Cuban liberation authorities had different governing reach. The original published reading describes the transition year.",
                    METHOD.rsplit("/", 1)[0] + "/cuba-compass-review.md",
                ]
            if key == "HUN" and (year <= 1917 or hungary_wartime_extent):
                if hungary_wartime_extent:
                    result["label"] = "Hungary geographic reference excluding wartime annexations"
                    note = "This present-day outline locates the Hungarian source unit, which excludes territories temporarily annexed during the Second World War. The dated outline remains separately available."
                elif year <= 1866:
                    result["label"] = "Kingdom of Hungary under Habsburg rule geographic reference"
                    note = "The Hungarian comparative series describes crown institutions, including historical lands outside the present-day geographic reference. Habsburg, revolutionary and imperial authorities have separate records."
                else:
                    result["label"] = "Hungarian half of the Dual Monarchy geographic reference"
                    note = "The Hungarian institutional series describes Transleithania, including lands outside this present-day reference. The common Austro-Hungarian institutions and the combined dated outline remain separate."
                result["seriesNote"] = [note, METHOD.rsplit("/", 1)[0] + "/hungary-compass-review.md"]
            if key == "JOR" and year <= 1919:
                result["label"] = "Jordan geographic reference before the Transjordan government"
                result["seriesNote"] = [
                    "This present-day locator includes separately documented districts, customary authorities and wartime jurisdictions. The Ottoman dated boundaries and edges remain distinct. The Jordan comparative series begins in 1922.",
                    METHOD.rsplit("/", 1)[0] + "/jordan-history.md",
                ]
            if key == "BEN" and year < 1900:
                result["label"] = "Benin geographic reference"
                if year < 1892:
                    scope = "This present-day reference contains distinct historical courts and coastal administrations. The comparative observations begin in 1892."
                elif year <= 1894:
                    scope = "This present-day reference locates French military and colonial expansion. The original LIED series is coded for the emerging colonial area. The contemporaneous royal and coastal authorities have distinct jurisdiction."
                else:
                    scope = "This present-day reference locates the colonial series during territorial consolidation. French administration, regional royal authorities and distinct coastal jurisdictions had different geographic reach."
                result["seriesNote"] = [scope, METHOD.rsplit("/", 1)[0] + "/benin-compass-review.md"]
            if key == "HND" and year < 1886:
                if year < 1824:
                    result["label"] = "Honduras geographic reference"
                    scope = "This present-day reference locates separate Honduran provincial and coastal authorities. Published Guatemala observations for the wider jurisdiction do not measure these local authorities individually."
                elif year < 1838:
                    result["label"] = "State of Honduras in the Central American federation"
                    scope = "This present-day reference locates the Honduran constituent state. The wider federation and its separately recorded government have a different geographic scope."
                else:
                    result["label"] = "Independent Honduras geographic reference"
                    scope = "This present-day reference locates the independent Honduran institutional series. Separate authority over and claims to islands and coastal territory changed during these years."
                result["seriesNote"] = [scope, METHOD.rsplit("/", 1)[0] + "/honduras-compass-review.md"]
            if key == "BFA" and volta_reference:
                result["label"], scope = volta_reference
                result["seriesNote"] = [scope, METHOD.rsplit("/", 1)[0] + "/burkina-faso-compass-review.md"]
            if key == "MWI" and nyasaland_reference:
                result["seriesNote"] = [
                    "Nyasaland had separate local institutions within the Federation. The published V-Dem Malawi "
                    "series describes the whole Federation here, and LIED retains the original Malawi-coded series.",
                    METHOD.rsplit("/", 1)[0] + "/malawi-compass-review.md",
                ]
            if key == "SEN" and year == 1959:
                result["seriesNote"] = [
                    "This reference shows Senegal's own component institutions. "
                    "The separately dated Mali Federation boundary includes the Sudanese Republic as well.",
                    METHOD.rsplit("/", 1)[0] + "/senegal-history.md",
                ]
            if key == "BGD" and bengal_reference:
                result["seriesNote"] = [
                    "The eastern reference identifies the historic jurisdiction in this area. "
                    "The dated British Indian or Pakistani extent has its own scope and edges. "
                    "The comparative Bangladesh series begins in 1971.",
                    METHOD.rsplit("/", 1)[0] + "/bangladesh-history.md",
                ]
            if key == "GRC" and early_greek_reference:
                result["seriesNote"] = [
                    "The reference locates different Greek mainland and island authorities. "
                    "The national comparative series begins with the Provisional Administration in 1822. "
                    "Its dated outline starts in 1829, and Ottoman authority is recorded separately.",
                    METHOD.rsplit("/", 1)[0] + "/greece-history.md",
                ]
            if key == "BGR" and replacement_reference_units("355", year):
                scope = (
                    "The 1885 V-Dem reading includes Eastern Rumelia after effective union. "
                    "The original CShapes-Europe outline omits it through December 1885."
                    if year == 1885 else
                    "The published country-year institutional scope includes changing wartime jurisdictions in Dobruja "
                    "and Western Thrace. The original outlines omit part of the geography described by the V-Dem guide."
                )
                result["seriesNote"] = [scope, METHOD.rsplit("/", 1)[0] + "/bulgaria-compass-review.md"]
            if key == "PRT" and replacement_reference_units("235", year):
                result["seriesNote"] = [
                    "Liberal and Miguelist authorities held different parts of mainland Portugal. "
                    "V-Dem codes the European Portuguese unit, and the original mainland outline does not separate the rival jurisdictions.",
                    METHOD.rsplit("/", 1)[0] + "/portugal-compass-review.md",
                ]
            if key == "ERI" and (assab_scope or eritrea_overlay or replacement_reference_units("531", year)):
                if assab_scope:
                    result["label"] = "Eritrea geographic reference during Italian coastal expansion"
                    scope = "This present-day reference includes distinct local, inland and coastal authorities. The separate dated Assab concessions outline covers only part of the coast. There is no comparable institutional observation for this reference."
                elif year == 1889:
                    scope = "This present-day reference locates Italian expansion before the Eritrean civil colony was established on 1 January 1890. Different areas remained under separate local authorities."
                elif 1936 <= year <= 1940:
                    scope = "The institutional source describes the Eritrea Governorate in Italian East Africa. This present-day geographic reference omits adjoining districts that it administered."
                elif year <= 1961:
                    scope = "This present-day reference shows the separately observed Eritrean member institutions. The larger dated Ethiopian outline includes both federal components."
                elif year <= 1990:
                    scope = "This present-day reference shows the separately observed Eritrean territorial institutions after the federation ended in November 1962. The dated Ethiopian extent and its broader observations remain available."
                else:
                    scope = "The Eritrean provisional government exercised authority from May 1991. This present-day reference locates that jurisdiction. V-Dem's publisher classification continues the Ethiopian territorial phase until formal independence in 1993."
                result["seriesNote"] = [scope, METHOD.rsplit("/", 1)[0] + "/eritrea-compass-review.md"]
            if key == "PRK" and northern_korea_reference:
                result["seriesNote"] = [
                    "The geographic reference locates the northern portion of the Korean peninsula. "
                    "The earlier observed series describes the combined Korean jurisdiction. "
                    "Separate directly measured northern institutions begin during the 1945 occupation.",
                    METHOD.rsplit("/", 1)[0] + "/north-korea-history.md",
                ]
            if key == "LBR" and year < 1886:
                result["seriesNote"] = [
                    "The modern reference locates separate Indigenous authorities and the dated coastal governments. "
                    "The national comparative series starts with Cape Mesurado in 1821 and follows the expansion of that jurisdiction. "
                    "Maryland in Liberia and the Indigenous administrations remain documented separately.",
                    METHOD.rsplit("/", 1)[0] + "/liberia-history.md",
                ]
            if key == "SRB" and serbian_reference:
                if year <= 1878:
                    scope = "The present-day outline locates the documented Serbian uprisings and principality. Ottoman fortress authority and Vojvodina have separate territorial histories. Serbia gained international recognition in 1878; its pinned dated outline starts in 1879."
                elif year <= 1944:
                    scope = "V-Dem unit 198 measures the Territory of the Military Commander in Serbia in 1941–44. The separate Yugoslav royal exile, partisan administrations, Axis administrations and prewar dated boundary cover different jurisdictions."
                elif year <= 1992:
                    scope = "V-Dem dates the removal of different republics from the federation’s country unit separately. This reference carries that original annual reading while the dated polygon follows the border chronology of Yugoslavia."
                elif year >= 2006:
                    scope = "The Serbian republican readings continue after the 2006 state union dissolution. The dated publisher boundary still includes Kosovo in 2006 and 2007. Its separate UN administration and institutions remain visible on their own reference."
                else:
                    scope = "From 1998 V-Dem measures the Serbian constituent republic. The federal comparator and its dated outline include Montenegro through the 2006 dissolution. Kosovo has a separate UN administration and institutional series from 1999."
                result["seriesNote"] = [scope, METHOD.rsplit("/", 1)[0] + "/serbia-compass-review.md"]
            if key == "KOS" and kosovo_reference:
                result["seriesNote"] = [
                    "UN Security Council Resolution 1244 established a separate interim administration in 1999. V-Dem code 43 measures institutions in Kosovo under that administration and the subsequent provisional framework. The dated federal or Serbian outline has broader scope.",
                    METHOD.rsplit("/", 1)[0] + "/serbia-compass-review.md",
                ]
            if key == "GTM" and year < 1886:
                if year <= 1838:
                    scope = ("This modern geographic reference locates one part of the historical regional jurisdiction. "
                             "V-Dem 78 and LIED 90 describe the dated Captaincy General, provincial affiliation or federation. "
                             "The constituent State and locally exercised authorities have separate histories.")
                else:
                    scope = ("The reference locates the sovereign Guatemalan State and subsequent Republic before the first dated "
                             "CShapes frame. Los Altos and locally exercised authority have separate geographic and governing histories.")
                result["seriesNote"] = [scope, METHOD.rsplit("/", 1)[0] + "/guatemala-history.md"]
            if key == "KOR" and year < 1886:
                result["seriesNote"] = [
                    "This present-day locator marks the historical court of Joseon. "
                    "The V-Dem unit labeled South Korea and the LIED Korea unit cover the Korean peninsula in this period. "
                    "The earlier jurisdiction and local authorities have separate geographic records.",
                    METHOD.rsplit("/", 1)[0] + "/south-korea-history.md",
                ]
            if key == "AZE":
                if year <= 1917:
                    scope = ("The reference locates several former khanates, provinces and local jurisdictions. "
                             "Persian, Russian and local administrations have separately dated authority. "
                             "There is no directly observed common political series for this reference before 1990.")
                elif year <= 1990:
                    scope = ("This present-day geographic reference locates the dated Azerbaijan Democratic Republic or "
                             "Azerbaijan Soviet Socialist Republic alongside larger imperial and union outlines. "
                             "V-Dem begins its separate Azerbaijani institutional series in 1990 under the Azerbaijan SSR.")
                elif year <= 2022:
                    scope = ("The November 2020 agreement and subsequent district transfers changed actual territorial reach. "
                             "V-Dem includes transferred districts and continues to exclude the separately administered "
                             "breakaway region through this phase. The map uses a present-day national reference.")
                else:
                    scope = ("Azerbaijani territorial control changed in September 2023. Displacement, subsequent "
                             "local administration and external claims have distinct dated records. "
                             "The national feature readings describe national institutions.")
                result["seriesNote"] = [scope, METHOD.rsplit("/", 1)[0] + "/azerbaijan-history.md"]
            nodes.append(result)
        reference_links = geography["referenceLinks"]
        if year < MALAYSIAN_BORNEO_FIRST_FEATURE_YEAR:
            reference_links = [pair for pair in reference_links if "MYS" not in pair or
                               all(unit not in pair for unit in ("BRN", "IDN"))]
        reference_areas_with_links = set(references)
        if year < 1900:
            reference_areas_with_links.discard("BEN")
        if volta_reference:
            reference_areas_with_links.discard("BFA")
        if year == 1959:
            reference_areas_with_links.discard("SEN")
        if bengal_reference:
            reference_areas_with_links.discard("BGD")
        if early_greek_reference:
            reference_areas_with_links.discard("GRC")
        if year < 1816 or replacement_reference_units("235", year):
            reference_areas_with_links.discard("PRT")
        if year <= 1878 or replacement_reference_units("355", year):
            reference_areas_with_links.discard("BGR")
        if eritrea_overlay or assab_scope:
            reference_areas_with_links.discard("ERI")
        if northern_korea_reference:
            reference_areas_with_links.discard("PRK")
        if year <= 1917 or hungary_wartime_extent:
            reference_areas_with_links.discard("HUN")
        if year <= 1919:
            reference_areas_with_links.discard("JOR")
        if year < 1886:
            reference_areas_with_links.difference_update(("LBR", "GTM"))
        if serbian_reference:
            reference_areas_with_links.discard("SRB")
        if kosovo_reference:
            reference_areas_with_links.discard("KOS")
        if azerbaijan_reference:
            reference_areas_with_links.discard("AZE")
        links.extend([f"ref:{left}", f"ref:{right}", "reference"] for left, right in reference_links
                     if left in reference_areas_with_links and right in reference_areas_with_links)
        ids = {item["id"] for item in nodes}
        if len(ids) != len(nodes) or any(left == right or left not in ids or right not in ids for left, right, _ in links):
            raise ValueError(f"Invalid graph for {year}")
        # The polygon map can expose a modern reference outline underneath a
        # historical extent even when that reference is suppressed in the graph.
        covered_references = {
            key: feature_record(reading["units"], features, priors[year], year, key)
            for key in sorted(covered & geography["references"].keys())
        }
        by_unit = reviews.get(year, {})
        for item in nodes:
            selections = by_unit.get(item["unit"], {})
            if institution_unit := item.get("institutionUnit"):
                institutional = {feature: identifier for feature, identifier in by_unit.get(institution_unit, {}).items()
                                 if feature != "economic"}
                selections = {**selections, **institutional}
            attach_reviews(item, selections, decisions)
        for unit, item in covered_references.items():
            attach_reviews(item, by_unit.get(unit), decisions)
        frame = {"version": 1, "year": year, "nodes": nodes, "links": links,
                 "coveredReferences": covered_references}
        foreground_references = [unit for unit, visible in (("ERI", eritrea_overlay), ("HUN", hungary_foreground), ("AZE", year == 1990)) if visible]
        if foreground_references:
            frame["foregroundReferences"] = foreground_references
        write(f"network/{year}", frame)
        annual[year] = {"nodes": len(nodes), "seats": sum(bool(item["seat"]) for item in nodes),
                        "datedNodes": len(dated), "links": len(links), "datedLinks": len(geometry["links"]),
                        "featureCoverage": dict(Counter(feature[0] for item in nodes
                                                       for feature, value in zip(FEATURES, item["vector"]) if value is not None))}
    write("network/index", {**manifest, "coverage": annual})
