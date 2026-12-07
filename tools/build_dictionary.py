#!/usr/bin/env python3
"""Build a separate, reproducible SQLite research dictionary; no dependencies."""
import argparse, csv, hashlib, json, os, sqlite3, tempfile, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
def key(s):
    return " ".join("".join(c for c in unicodedata.normalize("NFD", s.casefold().replace("đ","d")) if unicodedata.category(c) != "Mn").split())
def digest(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()
def build(primary, phonetic, output):
    rows = json.loads(primary.read_text(encoding="utf-8"))
    if not isinstance(rows,list): raise ValueError("Expected JSON array")
    output.parent.mkdir(parents=True,exist_ok=True)
    if output.resolve() in {primary.resolve(), phonetic.resolve() if phonetic else primary.resolve()}: raise ValueError("Output overlaps input")
    fd, name = tempfile.mkstemp(dir=output.parent, suffix=".sqlite")
    os.close(fd)
    db = None
    try:
        db = sqlite3.connect(name)
        db.executescript("""
        PRAGMA foreign_keys=ON;
        PRAGMA user_version=1;
        CREATE TABLE sources(id TEXT PRIMARY KEY, sha256 TEXT NOT NULL, license TEXT NOT NULL);
        CREATE TABLE abbreviation(id TEXT PRIMARY KEY, code TEXT NOT NULL, code_key TEXT NOT NULL,
          vi TEXT NOT NULL, en TEXT NOT NULL, single_meaning TEXT NOT NULL,
          meaning_key TEXT NOT NULL, provenance TEXT NOT NULL, source_id TEXT NOT NULL REFERENCES sources(id),
          CHECK(length(trim(code))>0), CHECK(length(trim(vi||en||single_meaning))>0));
        CREATE INDEX abbreviation_code ON abbreviation(code_key);
        CREATE TABLE phonetic(row_no INTEGER PRIMARY KEY, original TEXT NOT NULL, original_key TEXT NOT NULL,
          transliteration TEXT NOT NULL, source_id TEXT NOT NULL REFERENCES sources(id),
          CHECK(length(trim(original))>0), CHECK(length(trim(transliteration))>0));
        CREATE INDEX phonetic_original ON phonetic(original_key);
        CREATE TABLE metadata(key TEXT PRIMARY KEY, value TEXT NOT NULL);
        CREATE VIEW review_candidates AS SELECT DISTINCT a.id,a.code,p.row_no,p.original,p.transliteration
          FROM abbreviation a JOIN phonetic p ON a.code_key=p.original_key;
        """)
        db.execute("INSERT INTO sources VALUES(?,?,?)",("abbreviation",digest(primary),"source rights unverified"))
        for r in rows:
            fields=[r[k] for k in ("id","code","vi","en","single","source")]
            if not all(isinstance(x,str) for x in fields): raise ValueError("Invalid primary row")
            i,c,v,e,s,p=fields
            db.execute("INSERT INTO abbreviation VALUES(?,?,?,?,?,?,?,?,?)",(i,c,key(c),v,e,s,key(" ".join([v,e,s])),p,"abbreviation"))
        if phonetic:
            db.execute("INSERT INTO sources VALUES(?,?,?)",("phonetic",digest(phonetic),"not stated; local research only"))
            with phonetic.open(encoding="utf-8-sig",newline="") as stream:
                reader=csv.DictReader(stream)
                if reader.fieldnames != ["original","transliteration"]: raise ValueError("Unexpected CSV header")
                for n,r in enumerate(reader,1):
                    if None in r or any(not isinstance(r[k],str) or not r[k].strip() for k in reader.fieldnames): raise ValueError(f"Bad CSV row {n}")
                    o,t=r["original"],r["transliteration"]
                    db.execute("INSERT INTO phonetic VALUES(?,?,?,?,?)",(n,o,key(o),t,"phonetic"))
        stats={k:db.execute(q).fetchone()[0] for k,q in {
            "abbreviation_rows":"SELECT count(*) FROM abbreviation",
            "phonetic_rows":"SELECT count(*) FROM phonetic",
            "phonetic_unique_originals":"SELECT count(DISTINCT original_key) FROM phonetic",
            "review_candidates":"SELECT count(*) FROM review_candidates",
            "phonetic_duplicate_pairs":"SELECT count(*) FROM phonetic"}.items()}
        stats["phonetic_duplicate_pairs"]-=db.execute("SELECT count(*) FROM (SELECT DISTINCT original,transliteration FROM phonetic)").fetchone()[0]
        for k,v in stats.items():db.execute("INSERT INTO metadata VALUES(?,?)",(k,str(v)))
        db.commit()
        if db.execute("PRAGMA integrity_check").fetchone()[0]!="ok" or db.execute("PRAGMA foreign_key_check").fetchone(): raise RuntimeError("Integrity failure")
        db.close();db=None
        os.replace(name,output)
        return stats
    finally:
        if db: db.close()
        if os.path.exists(name): os.unlink(name)
def lookup(path,query,kind,limit=50):
    q=key(query)
    if not q: raise ValueError("Query must not be empty")
    db=sqlite3.connect(path.resolve().as_uri()+"?mode=ro",uri=True)
    db.row_factory=sqlite3.Row
    try:
        if kind=="abbreviation":
            sql="""SELECT id,code,vi,en,single_meaning,provenance FROM abbreviation
              WHERE instr(code_key,?)>0 OR instr(meaning_key,?)>0
              ORDER BY CASE WHEN code_key=? THEN 0 WHEN substr(code_key,1,length(?))=? THEN 1 ELSE 2 END,code_key,id LIMIT ?"""
            args=(q,q,q,q,q,limit)
        else:
            sql="SELECT row_no,original,transliteration FROM phonetic WHERE original_key=? ORDER BY row_no LIMIT ?"
            args=(q,limit)
        return [dict(r) for r in db.execute(sql,args)]
    finally:db.close()
def main():
    p=argparse.ArgumentParser(description=__doc__);sub=p.add_subparsers(dest="cmd",required=True)
    b=sub.add_parser("build");b.add_argument("--primary",type=Path,default=ROOT/"data/dictionary.json");b.add_argument("--phonetic",type=Path);b.add_argument("--output",type=Path,default=ROOT/"research/dictionary.sqlite")
    q=sub.add_parser("lookup");q.add_argument("query");q.add_argument("--db",type=Path,default=ROOT/"research/dictionary.sqlite");q.add_argument("--kind",choices=["abbreviation","phonetic"],default="abbreviation");q.add_argument("--limit",type=int,choices=range(1,501),default=50,metavar="1-500")
    a=p.parse_args()
    print(json.dumps(build(a.primary,a.phonetic,a.output) if a.cmd=="build" else lookup(a.db,a.query,a.kind,a.limit),ensure_ascii=False,indent=2))
if __name__=="__main__":main()
