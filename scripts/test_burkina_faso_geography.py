import json
import unittest

from export_atlas import REFERENCE, extract
from export_network import reviewed_series


class BurkinaFasoGeographyTest(unittest.TestCase):
    def test_aligns_year_end_geometry_with_separately_coded_jurisdictions(self):
        geography = extract('network-geography')
        features = extract('network-features')
        joins = json.loads((REFERENCE / 'network-series-joins.json').read_bytes())
        series = reviewed_series(joins, features)
        for year, name in (
            (1919, 'French Upper Volta'), (1931, 'French Upper Volta'),
            (1947, 'French Upper Volta'), (1957, 'French Upper Volta'),
            (1958, 'Autonomous Republic of Upper Volta'), (1959, 'Autonomous Republic of Upper Volta'),
            (1960, 'Republic of Upper Volta'), (1983, 'Republic of Upper Volta'),
            (1984, 'Burkina Faso'), (2019, 'Burkina Faso'),
        ):
            with self.subTest(year=year):
                row = series[year]['439']
                self.assertEqual((row['unit'], row['label']), ('BFA', name))
                shapes = [geography['dated'][index] for index in geography['years'][str(year)]['nodes']]
                shape = next(item for item in shapes if item[0] == '439')
                anchor = 10000 * year + 1231
                self.assertLessEqual(shape[4], anchor)
                self.assertGreaterEqual(shape[5], anchor)
                self.assertEqual(features['lied'][str(year)]['BFA'][1:3], [439, 54])
        for year in range(1932, 1947):
            with self.subTest(year=year):
                shapes = [geography['dated'][index] for index in geography['years'][str(year)]['nodes']]
                self.assertFalse(any(item[0] == '439' for item in shapes))
                self.assertNotIn('439', series.get(year, {}))
                self.assertNotIn('BFA', features['vdem'][str(year)])
                self.assertNotIn('BFA', features['lied'][str(year)])
        self.assertIn('4 September 1947', series[1947]['439']['scope'])


if __name__ == '__main__':
    unittest.main()
