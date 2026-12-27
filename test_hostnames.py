import unittest

from hostnames import to_dns


class ToDns(unittest.TestCase):
    def test_accents(self):
        self.assertEqual(to_dns("Bücher.example"), "xn--bcher-kva.example")

    def test_plain(self):
        self.assertEqual(to_dns(" Example.com "), "example.com")


if __name__ == "__main__":
    unittest.main()
