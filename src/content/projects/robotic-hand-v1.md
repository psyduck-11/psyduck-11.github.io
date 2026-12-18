---
idCode: "PRJ-02"
title: "Robotic Hand (v1)"
subtitle: "First-generation tendon-driven articulated robotic hand prototype with public GitHub repository"
status: "Completed"
featured: true
order: 2
timeframe: "2025 — 2026"
categories: ["Mechatronics", "CAD", "Software"]
summary: "My foundational tendon/cable-driven robotic hand combining SolidWorks/Fusion 360 3D-printed fingers, servo actuation, and Arduino/ESP32 control—published on GitHub and motivating my current crossed-linkage soft robotics research."
# EDIT HERE: Append your exact repository slug after psyduck-11/
repoUrl: "https://github.com/psyduck-11/ESP32_HandRobot_Inmoov"
specs:
  - label: "Mechanism"
    value: "Tendon / Cable-Driven Fingers"
  - label: "Actuation & MCU"
    value: "Servos + Arduino / ESP32"
  - label: "CAD & Fabrication"
    value: "SolidWorks / Fusion 360 + 3D Printing"
  - label: "Outcome"
    value: "Motivated Crossed-Linkage Soft Hand"
milestones:
  - version: "v1.0"
    date: "2025"
    note: "Designed initial hand structure, integrated actuation/control scripts, and published code and project files to GitHub."
  - version: "Retrospective"
    date: "2026"
    note: "Identified mechanical compliance and grasp adaptability limitations—directly inspiring the Soft Robotic Hand (PRJ-01)."
---

## Overview

This project was my first end-to-end build of a robotic hand, uniting mechanical design, actuation, and software control. All source files and documentation are hosted publicly on GitHub.

> **Note for visitors:** This page is intentionally structured as a concise engineering spec sheet linking directly to the public repository. Photos and test videos will be added as I archive additional hardware media.

## Engineering Takeaways

- **Mechanical Tolerances Matter:** Small clearance and friction issues in multi-joint finger assemblies compound quickly under load.
- **Why Soft Robotics Next:** Observing how rigid linkages respond to off-axis contact highlighted why compliant structures are so compelling for safe, adaptive grasping—directly shaping my current research direction in [Soft Robotic Hand (PRJ-01)](/projects/soft-robotic-hand).
- **Version Control & Reproducibility:** Structuring code and design notes cleanly on GitHub made it much easier to revisit and improve earlier decisions.

## Repository

Explore the full code and project files on GitHub using the **View GitHub Repository** button at the top of this page.
