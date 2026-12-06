"""Regenerate the graph's direct LIED and historical V-Dem fields."""
import argparse
import hashlib
from collections import defaultdict
from pathlib import Path

from prepare_atlas_sources import SOURCES, write
from prepare_institutional_proxies import identity_tables, identify_unit, source_rows

LIED_FIELDS = ("executive_elections", "legislative_elections", "competitive_elections", "male_suffrage", "female_suffrage")
VDEM_FIELDS = ("v2x_civlib", "v2x_jucon", "v2xlg_legcon", "v2xeg_eqprotec", "v2clslavem_osp", "v2clslavef_osp")


def lied_table(path, identities):
    groups = defaultdict(lambda: defaultdict(list))
    undocumented = 0
    for name, cow, vdem, year, electoral, liberties, sovereign, *votes in source_rows(path, LIED_FIELDS):
        unit, _ = identify_unit(name, cow, vdem, year, *identities)
        undocumented += sum(value not in (0, 1, None) for value in votes)
        values = [round(electoral / 6, 4), liberties, sovereign, *(value if value in (0, 1) else None for value in votes)]
        groups[year][unit].append([name, cow, vdem, values])
    print(undocumented, "LIED field values outside the documented binary coding")
    return {year: {unit: rows[0] for unit, rows in groups_by_unit.items() if len(rows) == 1}
            for year, groups_by_unit in sorted(groups.items())}


def vdem_table(path, vdem_keys):
    import math

    import pyreadr

    if hashlib.sha256(path.read_bytes()).hexdigest() != SOURCES["vdem.RData"][1]:
        raise ValueError("Unexpected V-Dem snapshot")
    data = pyreadr.read_r(str(path))["vdem"]
    groups = defaultdict(dict)
    columns = ["country_id", "country_name", "year", *VDEM_FIELDS]
    for numeric_id, name, source_year, *features in data[columns].itertuples(index=False, name=None):
        year = int(source_year)
        if year < 1800:
            continue
        unit = vdem_keys.get(year, {}).get(int(numeric_id))
        if not unit:
            continue
        if unit in groups[year]:
            raise ValueError(f"Ambiguous V-Dem join for {unit} in {year}")
        values = [round(value / (4 if field.endswith("_osp") else 1), 3) if math.isfinite(value) else None
                  for field, value in zip(VDEM_FIELDS, features)]
        groups[year][unit] = [name, int(numeric_id), values]
    return dict(sorted(groups.items()))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--lied", type=Path, required=True)
    parser.add_argument("--vdem", type=Path, required=True)
    args = parser.parse_args()
    identities = identity_tables()
    result = {"lied": lied_table(args.lied, identities), "vdem": vdem_table(args.vdem, identities[0])}
    write("network-features", result)
    for dataset, rows in result.items():
        print(dataset, sum(map(len, rows.values())), "polity-years")
