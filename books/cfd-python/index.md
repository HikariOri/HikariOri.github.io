---
id: cfd-python
title: "CFD Python: 12 Steps to Navier–Stokes"
subtitle: 数值流体力学 Python 实践笔记
author: Lemon
lang: en
date: 2025-07-01
tags:
  - CFD
  - Python
  - PDE
  - Navier-Stokes
summary: 16 interactive Jupyter Notebooks implementing Lorena A. Barba's 12 Steps to Navier–Stokes (1-D/2-D convection, diffusion, Burgers, Laplace, Poisson, cavity flow, and channel flow).
chapters:
  - 00-quick-python-intro.ipynb
  - 01-step-1-linear-convection.ipynb
  - 02-step-2-nonlinear-convection.ipynb
  - 03-cfl-condition.ipynb
  - 04-step-3-1d-diffusion.ipynb
  - 05-step-4-1d-burgers.ipynb
  - 06-array-operations-numpy.ipynb
  - 07-step-5-2d-linear-convection.ipynb
  - 08-step-6-2d-nonlinear-convection.ipynb
  - 09-step-7-2d-diffusion.ipynb
  - 10-step-8-2d-burgers.ipynb
  - 11-defining-functions-python.ipynb
  - 12-step-9-2d-laplace.ipynb
  - 13-step-10-2d-poisson.ipynb
  - 14-step-11-cavity-flow.ipynb
  - 15-step-12-channel-flow.ipynb
---

# CFD Python: 12 Steps to Navier–Stokes

Interactive Jupyter Notebook series implementing Lorena A. Barba's *12 Steps to Navier–Stokes* with NumPy, SymPy, and Matplotlib.

For the underlying PDE theory, finite-difference discretization, and numerical stability (CFL condition), see:

- @ref(mathematics::ch-de-pde-basics, text="PDE Classification & Classical Models (Heat / Wave / Laplace / Burgers)")
- @ref(mathematics::sec-de-numerics, text="Numerical PDE Methods & Stability Analysis")
- @ref(mathematics::sec-na-num-diff, text="Finite Difference Approximation") and @ref(mathematics::sec-na-ode-pde, text="Numerical Solvers for ODEs and PDEs")
- @ref(mathematics::sec-va-grad-div-curl-lap, text="Gradient, Divergence, Curl, and Laplacian")
- @ref(sympy-intro::sec-texel-post, text="SymPy Usage Guide") (used in Step 4 Burgers analytical solution)
