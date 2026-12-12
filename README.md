# Trip Planner

An interactive planner for trips from Jaipur: pick a state and trip, dates, who's going and how you travel, and the day plan, stays and cost update.

Live page: https://rani-gupta.github.io/trip-planner/

## Music credits

The music button plays short clips of tracks from [Pixabay Music](https://pixabay.com/music/), used under the [Pixabay Content License](https://pixabay.com/service/license-summary/), and one recording from [Freesound](https://freesound.org/) under CC BY 4.0:

| State | Tune | Track |
|---|---|---|
| Rajasthan | Jaisalmer folk | Traditional music recorded near Jaisalmer, ["BR_001_Rajasthan_music"](https://freesound.org/people/kevp888/sounds/440769/) by Kevin Luce (kevp888), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), trimmed and re-encoded |
| Rajasthan | Maand | [Desert Rajasthan Folk Music](https://pixabay.com/music/folk-desert-rajasthan-folk-music-583283/) |
| Rajasthan | Ghoomar | [Indian Rajasthani Style Cinematic Music](https://pixabay.com/music/india-free-soul-indian-rajasthani-style-cinematic-music-428685/) |
| Gujarat | Garba | [Instrumental Garba Song 2025](https://pixabay.com/music/world-free-soul-instrumental-garba-song-2025-405946/) |
| Gujarat | Dandiya | [Dandiyan](https://pixabay.com/music/india-dandiyan-bollywood-pop-music-421119/) |
| Gujarat | Dayro | [Gujarati Krishna Bhajan](https://pixabay.com/music/instrumental-gujarati-krishna-bhajan-garba-influenced-devotional-rhythm-585856/) |
| Punjab | Bhangra | [Bhangra instrumental music](https://pixabay.com/music/world-bhangra-instrumental-music-no-copyright-352835/) |
| Punjab | Punjabi folk | [Heer Ranjha](https://pixabay.com/music/india-heer-ranjha-429171/) |
| Uttar Pradesh | Ganga aarti | [Ganges River Ganga Aarti Ceremony](https://pixabay.com/music/acoustic-group-ganges-river-ganga-aarti-ceremony-474437/) |
| Uttar Pradesh | Ram bhajan | [Awadhi Ram Bhajan](https://pixabay.com/music/traditional-jazz-awadhi-ram-bhajan-traditional-awadhi-folk-no-copyright-585850/) |
| Uttar Pradesh | Kanha ki bansuri | [Kanha Ki Bansuri](https://pixabay.com/music/india-kanha-ki-bansuri-braj-krishna-bhajan-in-hindi-585862/) |
| Uttar Pradesh | Ayodhya Deepawali | [Ayodhya Ki Deepawali](https://pixabay.com/music/instrumental-ayodhya-ki-deepawali-hindu-festive-music-612280/) |
| Himachal Pradesh | Mountain air | [Himalayan Heart](https://pixabay.com/music/instrumental-himalayan-heart-background-music-surya-yonjan-561999/) |
| Uttarakhand | Valley flute | [bansuri flute](https://pixabay.com/music/world-bansuri-flute-406082/) |
| Jammu and Kashmir | Santoor sunrise | [Santoor Sunrise](https://pixabay.com/music/india-santoor-sunrise-627837/) |
| Madhya Pradesh | Forest dawn | [Indian Bansuri Flute Tarana Raga](https://pixabay.com/music/meditationspiritual-indian-bansuri-flute-tarana-raga-music-525950/) |
| Goa | Beach groove | [Tropical House Music - Goa](https://pixabay.com/music/beats-tropical-house-music-ashutosh-goa-419379/) |
| Kerala | Onam tune | [Kerala Onam Music](https://pixabay.com/music/india-kerala-onam-music-391845/) |

## Photos and map (github.io version only)

- Tapping a place opens photos fetched live from [Wikimedia Commons](https://commons.wikimedia.org/). Each caption names the photographer and licence of that photo.
- The route map uses [Leaflet](https://leafletjs.com/) with map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors. Lines are straight between stops, not the road route.


## More on the github.io version

- **Link preview:** sharing the link in WhatsApp or similar shows a title, description and preview image.
- **Share plan** button (next to Finalize) shares the chosen trip, dates, people and cost through the phone's share sheet, or copies it to the clipboard.
- **Add to calendar** downloads an `.ics` file with one all-day event per day of the plan.
- **Install and offline:** the page can be added to a phone's home screen. Music clips are saved after their first play, so tunes you have heard work offline.
- **Live forecast:** the weather box also shows a 5-day forecast for the farthest stop, from [Open-Meteo](https://open-meteo.com/).

- Finalised plans appear under "Upcoming trip" and, after the return date, under "Past trips" as a postcard to rate and write on (saved on that device only). Add ?demo=past to preview the postcard early.

- "Send on WhatsApp" and "Copy link" on a postcard send a link that carries the postcard inside it (no database). Anyone with the link can read it.

- Activity cards show a photo from Wikimedia Commons (credit on each photo); a few with no suitable photo keep the drawing.

- The trip banner is a train window view of the chosen state.

- Choosing another start city rewrites the route, day plan and booking legs. Those times are estimates; only the Jaipur trains and seats were checked.

- Other start cities show named trains where one was found on booking and timetable sites (12 Dec 2026); the rest show estimates. Confirm on IRCTC.

- Long journeys add travel days to the plan, and booking dates follow the day each leg is taken.
- Famous food: a show/hide line in each day of the plan, and an "Eat along the way" pop-up from the journey card, with well-known shop names (from travel guides and review sites; check they are open) and Wikimedia Commons photos.
- Route map shows estimated km on each leg and in total; food photo credits are on credits.html.
