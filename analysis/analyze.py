"""Compute the thesis results from real participant answers.

Usage: python analyze.py responses.csv
The file can be the CSV exported from Google Forms, or a text file with one
result per line. Scores are recomputed from the selected options.
"""
import csv, json, re, statistics as st, sys
from pathlib import Path
from scipy import stats

sys.stdout.reconfigure(encoding="utf-8")
BANK = Path(__file__).resolve().parent.parent / "quiz" / "questions.js"


def load_bank():
    text = BANK.read_text(encoding="utf-8")
    bank = json.loads(text[text.index("{"):text.rindex("}") + 1])
    return bank, {q["id"]: q for part in bank.values() for q in part}


def candidates(path):
    text = Path(path).read_text(encoding="utf-8-sig")
    if path.lower().endswith(".csv"):
        cells = [c for row in csv.reader(text.splitlines()) for c in row]
    else:
        cells = text.splitlines()
    return [c.strip() for c in cells if c.strip().startswith("{")]


def check(r, bank):
    ids = {k: [q["id"] for q in bank[k]] for k in bank}
    if r.get("order") not in ("AB", "BA"):
        return "unknown order"
    pre, post = ("a", "b") if r["order"] == "AB" else ("b", "a")
    for part, key in (("pre", pre), ("training", "training"), ("post", post)):
        if [x[0] for x in r[part]] != ids[key]:
            return f"wrong or missing questions in {part}"
        if any(x[1] not in range(4) for x in r[part]):
            return f"invalid option in {part}"
    for part, n in (("sebis", 8), ("sus", 10)):
        if len(r[part]) != n or any(v not in range(1, 6) for v in r[part]):
            return f"invalid {part}"
    return None


def main(path):
    bank, questions = load_bank()
    kept, seen = [], set()
    for n, raw in enumerate(candidates(path), 1):
        try:
            r = json.loads(raw)
            problem = check(r, bank)
        except (ValueError, KeyError, TypeError, IndexError) as error:
            r, problem = None, f"unreadable ({type(error).__name__})"
        if not problem and r["id"] in seen:
            problem = "duplicate id"
        if problem:
            print(f"Skipped result {n}: {problem}")
            continue
        seen.add(r["id"])
        kept.append(r)

    n = len(kept)
    print(f"Valid participants: N = {n}")
    if n < 3:
        sys.exit("At least 3 valid results are needed for the tests.")

    right = lambda x: x[1] == questions[x[0]]["correctIndex"]
    pct = lambda r, part: 100 * sum(map(right, r[part])) / 6
    pre, post = [pct(r, "pre") for r in kept], [pct(r, "post") for r in kept]
    diff = [b - a for a, b in zip(pre, post)]
    sebis = [st.mean(r["sebis"]) for r in kept]
    sus = [2.5 * sum(v - 1 if i % 2 == 0 else 5 - v for i, v in enumerate(r["sus"])) for r in kept]

    show = lambda name, v, unit="": print(f"{name}: M = {st.mean(v):.2f}{unit}, SD = {st.stdev(v):.2f}")
    show("Pre-test", pre, "%"); show("Post-test", post, "%"); show("Difference", diff, " points")
    show("SeBIS (adapted, 1-5)", sebis); show("SUS", sus)
    print(f"Order: AB = {sum(r['order'] == 'AB' for r in kept)}, BA = {sum(r['order'] == 'BA' for r in kept)}")

    print("\nTests")
    if len(set(diff)) == 1:
        print("All differences are identical, so no test can be computed.")
    else:
        w = stats.shapiro(diff)
        print(f"Shapiro-Wilk on the differences: W = {w.statistic:.3f}, p = {w.pvalue:.4f}")
        t = stats.ttest_rel(post, pre)
        ci = t.confidence_interval()
        print(f"Paired t-test: t({n - 1}) = {t.statistic:.2f}, p = {t.pvalue:.4g}, 95% CI [{ci.low:.2f}, {ci.high:.2f}]")
        print(f"Effect size: Cohen's dz = {st.mean(diff) / st.stdev(diff):.2f}")
        wx = stats.wilcoxon(post, pre)
        print(f"Wilcoxon (report this if Shapiro-Wilk p < .05): W = {wx.statistic:.1f}, p = {wx.pvalue:.4g}")
    if len(set(sebis)) > 1 and len(set(pre)) > 1:
        c = stats.pearsonr(sebis, pre)
        print(f"SeBIS and pre-test: r = {c.statistic:.2f}, p = {c.pvalue:.4f}")

    print("\nCorrect answers by category (pre -> post)")
    for i, q in enumerate(bank["a"]):
        a, b = (100 * sum(right(r[part][i]) for r in kept) / n for part in ("pre", "post"))
        print(f"  {q['category']}: {a:.0f}% -> {b:.0f}%")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
