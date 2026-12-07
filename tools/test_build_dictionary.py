import json, sqlite3, tempfile, unittest
from pathlib import Path
from build_dictionary import build, lookup, key
class DictionaryTest(unittest.TestCase):
    def test_separation_and_atomicity(self):
        with tempfile.TemporaryDirectory() as tmp:
            p=Path(tmp); primary=p/"primary.json"; csv=p/"phonetic.csv"; db=p/"out.sqlite"
            primary.write_text(json.dumps([dict(id="a",code="CUP",vi="Đơn vị",en="test",single="",source="fixture"),dict(id="b",code="CUP",vi="Khác",en="",single="",source="fixture")]),encoding="utf-8")
            csv.write_text("original,transliteration\ncup,cắp\ncamera,ca-mê-ra\ncup,cắp\n",encoding="utf-8")
            stats=build(primary,csv,db)
            self.assertEqual(stats["abbreviation_rows"],2);self.assertEqual(stats["phonetic_rows"],3)
            self.assertEqual(stats["phonetic_duplicate_pairs"],1)
            self.assertEqual(len(lookup(db,"cup","abbreviation")),2)
            self.assertEqual(lookup(db,"camera","abbreviation"),[])
            self.assertEqual(len(lookup(db,"camera","phonetic")),1)
            self.assertEqual(len(lookup(db,"don vi","abbreviation")),1)
            before=db.read_bytes()
            csv.write_text("invalid,header\nx,y\n",encoding="utf-8")
            with self.assertRaises(ValueError):build(primary,csv,db)
            self.assertEqual(db.read_bytes(),before)
    def test_normalization(self):
        self.assertEqual(key("  QSDĐ "), "qsdd")
if __name__=="__main__":unittest.main()
