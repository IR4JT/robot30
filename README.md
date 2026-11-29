# MSU Robot Career Assistant

A view-only, tablet-friendly screen for a robot career assistant: an animated welcome face, simulated conversations, internship recommendations by field, resume and interview tips, and career resources.

## Start

```sh
npm install
npm run dev
```

Open the local URL printed in your terminal (opening `index.html` directly shows a blank page). The layout is sized for a 16:10 tablet (2800 × 1752, about 1280 × 800 in the browser). On a tablet on the same Wi-Fi, use the network URL. The expand button in the header requests browser full screen where supported.

## Try the prototype

- The tablet sits on the robot's body (the robot has its own head), so the screen has no face. Tap the start screen, then one of six options.
- **Find jobs:** pick a field to see sample internships. Tap **Compare** on 2–3 of them to see them side by side. Each posting shows a status (Actively hiring, Closing soon, Position closed, or Can’t verify) so students can avoid ghost and fake postings; the prototype uses sample results. Each posting also has a QR code to find it on your phone.
- **Practice with me:** pick a topic, then answer 3 interview questions out loud with a 60-second timer. A tip and sample answer follow each one.
- **Application help:** resume tips and a resume builder (download a .txt draft); an interview question bank by category, plus typed interview practice.
- **Alumni finder:** answer three tap questions to get matched with sample alumni (simple rules, not AI), or browse by field. Profiles include a QR code to MSU alumni on LinkedIn.
- **Career resources:** Career Services, Handshake, career events, and a December calendar. Each event has a QR code that adds it to your phone's calendar.
- **Campus events** and **My plans** (bookmarked events, saved in this browser's local storage).
- **Tap to talk** offers simulated spoken prompts. **Test controls** jump to any feature or restart.
- Jump straight to a screen with the URL, for example `?screen=jobs&field=healthcare`, `?screen=compare&compare=h1,h2`, or `?screen=help&tab=interview`.

Internship listings and alumni profiles are made-up sample content. Events are sample content at real, verified MSU venues; dates and times are examples. The prototype is silent. To give the robot a voice later, set `SOUND_ON = true` at the top of `src/main.jsx`: the robot then reads its lines and interview questions aloud using the device's text-to-speech. Content lives in `src/data.js`.

## Production build

```sh
npm run build
npm run preview
```

## MSU location sources

The event details use these real locations and street addresses. Location links are also available in each event’s details. Walking distances are omitted because the robot’s location is not configured.

- [Breslin Student Events Center — MSU location and parking map](https://urca.msu.edu/files/resources/208/document/Breslin%20Center%20Parking%20Map%20and%20Entrance.pdf): 534 Birch Road.
- [Career Services Network — Student Services Building, Room 113](https://careernetwork.msu.edu/our-services/): 556 E. Circle Drive.
- [MSU Union Tower Room](https://union.msu.edu/venues/msu-union-tower-room), [Union address](https://union.msu.edu/about/contact): 49 Abbot Road.
- [Main Library Starbucks](https://eatatstate.msu.edu/campus-dining/starbucks), [Main Library address](https://lib.msu.edu/contact): 366 W. Circle Drive.
- [IM East](https://recsports.msu.edu/facilities/im-east): 804 E. Shaw Lane. Multipurpose room and access requirements are listed on the facility page.
- [Kresge Art Center](https://art.msu.edu/galleries/kresge-art-center-gallery/): 600 Auditorium Road.
