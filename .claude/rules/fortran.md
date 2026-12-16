---
paths:
  - "**/*.{f90,F90,f95,F95,f03,F03,f08,F08,f18,F18}"
  - "**/*.{f,F,for,FOR,ftn,fpp}"
  - "**/fpm.toml"
---

# Fortran rules

Loaded only when a Fortran file is read or edited. The user writes scientific code
(reactive transport, finite volume / finite element). For the EK/Kd two-site sorption model,
the user's claude.ai skill `ekkd-fvfe-reactive-transport-coder` has the model specifics.

## Style (modern free-form Fortran, 2008/2018)

- `implicit none` in every program unit (`implicit none (type, external)` when the compiler
  supports Fortran 2018).
- All procedures live in modules. `use my_mod, only: a, b`. Modules are `private` by
  default and export with `public`.
- Kinds from the standard: `use, intrinsic :: iso_fortran_env, only: dp => real64, i4 => int32`;
  literals carry the kind: `1.0_dp`, `0.5_dp`.
- Every dummy argument has `intent(in|out|inout)`. Mark procedures `pure` or `elemental`
  when they have no side effects.
- `allocatable` instead of `pointer` unless aliasing is really needed. Check
  `stat=`/`errmsg=` on allocate and `iostat=`/`iomsg=` on I/O. Open files with `newunit=`.
- Named constants (`parameter`) with units in a comment; no magic numbers.
- Arrays are column-major: the innermost loop runs over the first index.
- New code never uses `common`, `equivalence`, `goto`, implicit typing or fixed form.
  When editing legacy code, change only what the task needs and say what else looks risky.

## Build and check

Prefer fpm (Fortran Package Manager) when the project has `fpm.toml`:
`fpm build`, `fpm run`, `fpm test`, `fpm build --profile debug`.

Plain gfortran, debug build (use while developing and for every bug hunt):

```
gfortran -g -O0 -Wall -Wextra -Wimplicit-interface -fcheck=all -fbacktrace \
         -ffpe-trap=invalid,zero,overflow -finit-real=snan src/*.f90 -o app
```

- `-ffpe-trap=invalid` with `-finit-real=snan` stops at the first use of an uninitialised
  real. Do not add `precision` to the trap list: the runtime library itself triggers it.
- Release build: `-O2` (or `-O3 -march=native` for the user's own machine). Do not use
  `-ffast-math` unless the results were compared with a debug build.
- Intel ifx equivalent for debugging: `-g -O0 -check all -traceback -warn all -fpe0`.
- Compile modules before the files that `use` them (fpm and CMake handle the order).
- In a cloud session, check `gfortran --version` first. If it is missing, say so and
  suggest adding `apt-get install -y gfortran` to the cloud environment's setup script.

## Numerical models: trust nothing until checked

1. Units: SI everywhere, written next to each variable's declaration.
2. Mass balance: total mass in = out + stored, to round-off, every run.
3. Analytical check: compare with a closed form (Ogata-Banks for 1D advection-dispersion
   with retardation; batch kinetics solutions for sorption) and report L-infinity and L2 errors.
4. Limiting cases: kinetic model with very fast rate equals the equilibrium (Kd) model;
   zero sorption equals a tracer.
5. Grid and time-step refinement: the error must fall at the expected order.
6. Stability numbers printed at start: Courant (CFL) and grid Peclet.

## Files and portability

- Paths are relative to the run directory or come from an input file / argument. Never
  `/home/...` or `C:\...`. Forward slashes work on Windows too.
- Output: CSV with a header line that names each column and its unit.
- Tools: formatter `fprettify` or `findent`; language server `fortls` (`pip install fortls`)
  for editors on the PC; tests with `test-drive` under fpm.
- Calling Fortran from Python: `iso_c_binding` with `bind(C)`, or `f2py` (ships with NumPy).
