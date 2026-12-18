---
idCode: "PRJ-01"
title: "Soft Robotic Hand"
subtitle: "Crossed-linkage compliant finger geometry and parametric CAD for adaptive grasping"
status: "In Progress"
featured: true
order: 1
timeframe: "2026 — Present"
categories: ["Soft Robotics", "CAD", "Mechatronics"]
summary: "Ongoing VNU-UET Soft Robotics lab project designing a compliant robotic hand using a crossed-linkage mechanism in SolidWorks & Fusion 360 for smooth flexion and adaptive grasping."
# EDIT HERE: Update once your repository is public
repoUrl: "https://github.com/psyduck-11"
specs:
  - label: "Domain"
    value: "Soft Robotics / Compliant Manipulation"
  - label: "Mechanism"
    value: "Crossed-Linkage Compliant Architecture"
  - label: "CAD & Fabrication"
    value: "SolidWorks / Fusion 360 + 3D Printing (TPU / PLA)"
  - label: "Affiliation"
    value: "Soft Robotics Research Group, VNU-UET"
metrics:
  - label: "Target Fingers"
    value: "5-Finger Anthropomorphic / Modular"
  - label: "Design Focus"
    value: "Passive Compliance & Low Mass"
  - label: "Current Stage"
    value: "Single-Finger CAD & Prototype"
cadModel:
  src: "/models/soft-finger-placeholder.stl"
  caption: "Sample segmented soft-actuator finger geometry — replace public/models/soft-finger-placeholder.stl with your exported .stl file."
  color: "#0f52ba"
milestones:
  - version: "v0.1"
    date: "2026 Q3"
    note: "Literature review of soft pneumatic & tendon-driven hands; defined grasp requirements and modular finger dimensions."
  - version: "v0.2"
    date: "2026 Q4"
    note: "Parametric CAD modeling of single compliant finger segment and strain-limiting base geometry."
  - version: "v0.3 (Next)"
    date: "2027 Q1"
    note: "Fabricate first physical soft finger prototype, measure bend angle vs. actuation input, and document repeatability."
---

## Overview

Rigid robotic hands excel at high-precision industrial pick-and-place, but they struggle when interacting with fragile or irregularly shaped objects without complex force-control loops. This project explores **soft robotics** to build a compliant robotic hand that achieves adaptive grasping through mechanical intelligence and material deformation.

Building on lessons learned from my previous tendon-driven [Robotic Hand v1](/projects/robotic-hand-v1) project, this iteration transitions to a **crossed-linkage mechanism** developed within the Soft Robotics Research Group at VNU-UET—targeting cleaner kinematics, reduced cable friction/slack, and repeatable bench testing.

## Design Constraints & Approach

- **Modular Finger Architecture:** Designing each finger as an independently testable unit so actuator geometry can be iterated quickly before scaling to a full multi-finger palm.
- **Parametric CAD Workflow:** Key dimensions (chamber spacing, wall thickness, taper ratio, and mounting flange) are driven by parameters so geometry updates cleanly between prototypes.
- **Accessible Fabrication:** Targeting desktop 3D-printed molds (for silicone casting) and flexible filaments (TPU) to keep iteration cycles fast and student-lab friendly.

## CAD & Prototyping

The interactive 3D viewer above supports inspecting exported `.stl` assemblies directly in the browser (solid/wireframe modes, orbit, and zoom). As I finalize new finger and palm revisions, each exported CAD model can be dropped directly into this page alongside bench test measurements.

## Next Milestones

1. Complete bench testing on a single compliant finger prototype (bend curvature vs. input).
2. Design a compact palm manifold / tendon routing block to integrate multiple fingers.
3. Write a Python test harness to log actuation cycles and grasp repeatability.
