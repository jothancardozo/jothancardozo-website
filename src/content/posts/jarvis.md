---
title: JARVIS - Virtual Voice Assistant
description: A Python voice assistant that controls physical LED lights through an Arduino.
category: Hardware integration
section: projects
art: voice
label: Python · Arduino · Voice control
detail: View project
order: 4
---

Our team built JARVIS to connect a spoken command to a physical action. We chose an LED as the output because a change in the light gives immediate feedback.

## From speech to light

Python handles the voice assistant. The Arduino provides the link to the LED hardware. When the assistant recognises a lighting command, the Arduino changes the light’s state.

## Testing the two parts

A useful way to isolate a problem in this setup is to check the lighting control first. If the LED responds to a direct command, the next place to look is how the voice assistant interpreted the request.
