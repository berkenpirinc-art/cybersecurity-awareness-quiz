# Cybersecurity Awareness Quiz

A small web quiz about everyday online risks, in English and Turkish. It was built for a bachelor's thesis at Vistula University in Warsaw.

The quiz covers six topics: phishing, passwords, multi-factor authentication, public Wi-Fi, browser warnings and social engineering.

## How it works

1. Consent page (adults only)
2. 8 questions about security habits, adapted from SeBIS
3. Pre-test: 6 questions without feedback
4. Training: 6 questions with a short explanation after each answer
5. Post-test: 6 new questions without feedback
6. System Usability Scale (SUS), 10 statements
7. Final page, where the participant copies or downloads an anonymous result

The pre-test and post-test use two question sets, A and B. The application picks their order at random.

## Run it

Open `quiz/index.html` in a browser. There is nothing to install or build.

Before you use it in your own study, edit `quiz/config.js`:

| Field | Meaning |
|---|---|
| `researcher` | Name shown on the consent page |
| `contact` | Contact address shown on the consent page |
| `formUrl` | `https://` link of the form where participants paste their result |

The consent text in `quiz/texts.js` names this thesis and university. Change it too, and check whether your study needs ethics approval.

## Privacy and security

- The application does not ask for names or contact details.
- It does not send answers anywhere. They stay in memory until the participant shares the result.
- All text is inserted with `textContent`, and a Content Security Policy allows only the application's own scripts and styles.
- A web host or form service may keep its own logs, such as IP addresses.

## Analyse the results

Requires Python 3 and SciPy:

```
pip install scipy
python analysis/analyze.py responses.csv
```

The script reads a CSV file exported from the form. It skips incomplete and duplicate results, then reports the scores, a Shapiro-Wilk test, a paired t-test, a Wilcoxon test, the correlation between SeBIS and the pre-test, and the SUS score.

This repository contains no participant data or study results. Do not commit any: `.gitignore` excludes common data files.

## Files

| File | Content |
|---|---|
| `quiz/app.js` | Quiz logic |
| `quiz/questions.js` | Question bank |
| `quiz/texts.js` | Interface, consent and survey texts |
| `quiz/config.js` | Study settings |
| `analysis/analyze.py` | Statistics |

## Sources

- SeBIS: Egelman, S., & Peer, E. (2015). Scaling the security wall: Developing a security behavior intentions scale (SeBIS). The 8 items here are an adaptation, not the original scale.
- SUS: Brooke, J. (1996). SUS: A "quick and dirty" usability scale.

## AI assistance

The code, the questions and this README were written with the help of Claude, an AI assistant by Anthropic.

## License

The code is available under the [MIT License](LICENSE). The SeBIS and SUS scales belong to their authors.
