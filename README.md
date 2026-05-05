# Smart Travel Planner

Smart Travel Planner is a multi-page web app that generates personalized trip plans from user input using frontend logic and localStorage.

## Stack

- HTML5
- CSS3 + Bootstrap 5
- Vanilla JavaScript
- Chart.js
- Browser localStorage

## Key Features

- Login/Signup using localStorage
- Trip Input with validation and session-aware planning
- Auto-generated day-wise itinerary
- Budget Breakdown with pie chart and cost table
- Destination Details with curated places and trip facts
- Trip Summary with print and JSON download
- Saved Trips management (load, delete, clear)

## Destination Coverage

- Core sample destinations across India and international options
- Expanded Uttarakhand coverage:
  - Rishikesh
  - Haridwar
  - Nainital
  - Mussoorie
  - Dehradun
  - Auli
  - Jim Corbett
  - Kedarnath
  - Badrinath
  - Chopta
  - Almora

## LocalStorage Keys

- `stp_users`
- `stp_session_user`
- `stp_current_trip`
- `stp_saved_trips`

## Run Locally

1. Open this folder in VS Code.
2. Start `index.html` using Live Server.
3. Follow the full flow:
   Landing -> Login/Signup -> Trip Input -> Itinerary -> Budget -> Destination -> Summary -> Saved Trips.
