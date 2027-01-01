---
title: Topicus 2 - Teacher Planner
description: A weekly calendar for primary-school teachers to plan the school year, manage student groups and view colleagues’ schedules in read-only mode.
category: Education · Web application
section: projects
art: calendar
label: Java · Jersey · PostgreSQL · JavaScript
detail: View project
order: 1
---

A teacher planning next week’s lessons might want to see when another class is covering the same topic. That raises a design question: how can teachers coordinate their plans while keeping control of their own calendars?

Our team built **Topicus 2**, a web application for primary-school teachers, around that distinction. Teachers can edit their own plans and open a read-only view of a colleague’s week.

## A school year, one week at a time

The weekly calendar is the main workspace. Teachers can add learning items and activities, edit them as the timetable changes, and copy items they want to use again.

Imagine a reading group that meets every Tuesday. A teacher can copy the activity into the following week and adjust the plan for the next session. If another class needs to coordinate with the group, its teacher can check the schedule without changing it.

Teachers can also manage student groups and post announcements. A change that affects several classes can be shared in an announcement while each teacher updates their own calendar.

## Where permissions live

School administrators manage teachers and issue invitations. When a teacher signs in, the server records the teacher and school in the session. The API uses that information to limit requests to the teacher’s school.

That gives the application two separate questions to answer. Does the plan belong to the same school? If so, is the teacher allowed to edit it or only view it? A colleague’s calendar is the clearest example of why both checks matter.

## How we built it

We used HTML, CSS and JavaScript for the browser interface. The calendar communicates with a Java 11 REST API built with Jersey 3.1. On the server, data access objects use JDBC to run SQL against PostgreSQL. We wrote the queries directly, without an object-relational mapper.

Maven packages the application as a WAR file for Tomcat 10.1. The choice of server mattered because Jersey 3.1 uses the Jakarta namespace.

## Testing the planner

We tested the application at two levels. JUnit 5 tests checked the database operations in a separate PostgreSQL schema. Each test created and removed its own records so it could run independently.

Selenium tests exercised the application in a browser. They covered sign-in, calendar changes, student groups, announcements and the colleague view. For a shared planner, opening someone else’s timetable is only half the test. The other half is making sure it stays read-only.
