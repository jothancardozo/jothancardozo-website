---
title: iSpy - Intelligent Camera System
description: A Raspberry Pi 5 smart camera with a web dashboard and authenticated access.
section: projects
category: Embedded systems
cover: /uploads/Crisp Live Monitoring Dashboard.png
art: camera
label: Python · FastAPI · SQLite · Raspberry Pi
detail: View project
order: 2
draft: false
---

The iSpy team project puts a web interface in front of a Raspberry Pi 5 camera. The design question is simple. What should someone need to know about the Pi to use the camera?

## From a browser to the Pi

The interface uses Bootstrap, CSS and JavaScript. FastAPI handles requests, and SQLAlchemy connects the backend to SQLite. A session cookie lets the interface check who is signed in.

## Checking the connection

Two requests answer different questions. `/api/health` checks whether the service is responding. `/api/me` checks the current session. That distinction lets the interface tell a user whether to sign in again or check the connection.
