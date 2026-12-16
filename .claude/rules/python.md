---
paths:
  - "**/*.py"
  - "**/*.ipynb"
  - "**/pyproject.toml"
  - "**/requirements*.txt"
---

# Python rules

Loaded only when a Python file is read or edited. Most of the user's Python is scientific:
solvers, validation scripts, plots (numpy, scipy, matplotlib, pandas).

## Project setup

- Use `uv` when it is installed: `uv init`, `uv add numpy`, `uv add --dev pytest ruff`,
  `uv run python script.py`, `uv run pytest -q`. Otherwise a `.venv` with pip and a
  `requirements.txt`. Never install into the system Python.
- Config lives in `pyproject.toml` (ruff, pytest). Format and lint with
  `ruff format .` and `ruff check . --fix`.
- On the user's Windows PC the command is `python` (or `py`), not `python3`. Give both
  when writing instructions.

## Portable paths and files (the bug that kept coming back)

```python
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE / "outputs"
OUT.mkdir(exist_ok=True)
```

- Every input and output path is built from `HERE` or comes from a command-line argument.
  Never `/home/...`, `/tmp/...`, `/mnt/...` or `C:\...` in code.
- Open text files with `encoding="utf-8"` (Windows defaults to another encoding).
- Plots: `import matplotlib; matplotlib.use("Agg")` before `pyplot` in scripts that run
  without a screen; `fig.savefig(OUT / "name.png", dpi=150)`; `plt.close(fig)`.
- Scripts end with `if __name__ == "__main__": main()` and take parameters through
  `argparse`, so they can be imported and tested.

## Numerics

- Units in SI, stated in docstrings and in CSV column headers (`c_mol_m3`, `t_s`).
- Vectorise with numpy; avoid Python loops over grid cells unless the loop is the solver.
- Random numbers: `rng = np.random.default_rng(seed)` with the seed printed and saved.
- Overflow in `exp(a) * erfc(b)` (Ogata-Banks at high Peclet): use
  `np.exp(a - b**2) * scipy.special.erfcx(b)`.
- Compare arrays with `np.testing.assert_allclose(actual, expected, rtol=..., atol=...)`.
- Same checks as for Fortran models: mass balance, analytical solution, limiting cases,
  grid refinement (see `.claude/rules/fortran.md`, "Numerical models").

## Tests and output size

- `pytest -q` (quiet) and `--tb=short` keep output small. Run one test file while fixing,
  the whole suite before saying it is done.
- Keep logic in `.py` modules; notebooks only call it and plot.
- Calling Fortran: `f2py` (ships with NumPy) or `ctypes` with a `bind(C)` interface.
