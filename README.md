# Michigan State — Student Support

A tablet-friendly robot screen prototype with an animated welcome face, simulated conversations, interview practice, a local resume draft builder, and sample campus/career events.

## Start

```sh
npm install
npm run dev
```

Open the local URL printed in your terminal. On a tablet on the same Wi-Fi, use the network URL. The expand button in the header requests browser full screen where supported.

## Try the prototype

- Tap the welcome screen to open the home screen.
- Choose interview practice, resume help, career events, or campus events.
- Use **Tap to talk** to choose a simulated spoken prompt.
- Open **Test controls** to simulate a visitor, skip to a topic, enable optional spoken responses, or restart.
- Save sample events to **My plans**. Saved event IDs stay in this browser’s local storage.
- Create and download a plain-text resume draft. Resume details stay in memory in the current tab.

This prototype has no microphone recording, AI connection, live event feed, or event registration. Interview feedback is general scripted guidance; all events are sample content at real, verified MSU venues. Dates and times are examples, not live listings. Optional speech uses the browser’s built-in text-to-speech service.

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
