# 🚻 Got2Go

> **Work in progress:** this is my Demo Day build. Features are still being added, and things may change or break.

**A free, community-updated map of public restrooms in Boston.**

Got2Go helps you find a clean, public restroom near you fast. It also shows the details that matter before you walk over: whether it's free, when it's open, whether it has a baby changing table, and what other people thought of it.

**Live app:** [restroomdemoday-1.onrender.com](https://restroomdemoday-1.onrender.com/)

**Demo Got2Go**
Log in with the demo account:

   - Email: sample@sample.com
   - Password: sample@123

## Preview
![Got2Go](g2g.png)

## Why I built it

I run early in the morning around Boston, and more than once I needed a restroom with nothing open nearby and no good way to find one. Searching a regular map for "restroom" mostly shows places that are for customers only, closed, or not really public.

Lots of people have the same problem: runners, parents with small kids, delivery drivers, tourists, people with medical conditions, and anyone who works outside. Got2Go puts the answer in one place, and the people who use it keep it up to date.

---

## What you can do with it

**Without an account**
- **See restrooms on a map.** Tap any pin to see the name and address, then open its full page.
- **Browse a list** of every restroom in the app.
- **Filter the list** to show only restrooms that are **free** or that have a **baby changing table**.
- **Sort the list** by **highest rated** or by **nearest to me**, with the distance in miles.
- **Use my location.** The map centers on where you are, and "nearest to me" measures from your spot.
- **Open a restroom's page** to see its hours, cost, changing table, directions for finding it inside the building, star rating, photos and reviews.
- **Get directions.** One button opens Google Maps with walking or driving directions.

**With a free account**
- **Write a review** with a 1 to 5 star rating and an optional photo.
- **Delete your own reviews.** Nobody else can delete them.
- **Update a restroom's details** (hours, free or not, open 24 hours, changing table) when you find out something changed.

---

## How to use Got2Go (step by step)

You don't need to install anything. It works in any web browser on your phone or computer.

### Find a restroom near you
1. Open the [live app](https://restroomdemoday-1.onrender.com/).
2. Tap **Use My Location**. Your browser will ask if Got2Go can see your location. Tap **Allow**.
   - Your location is only used to center the map and sort by distance. It is not saved to an account, and it is forgotten when you close the tab.
   - If you tap **Don't allow**, the app still works. You just won't see distances.
3. Tap **Find a restroom** to open the map, or **Browse the list** to see them all.
4. On the map, tap a pin, then tap **View details**.

### Narrow down the list
1. Go to **Browse**.
2. Check **Free only** and/or **Baby Changing Table**.
3. Under **Sort by**, choose **Highest rated** or **Nearest to me**.
4. Tap **Apply**. Tap **Reset** to start over.

### Check a restroom before you go
On a restroom's page you'll find:
- **Cost, hours and changing table.** "Not reported" means nobody has added that detail yet.
- **How to find it**, for example "first floor, past the counter," when someone has added it.
- **Star rating, photos and reviews** from other people.
- **Get directions**, which opens Google Maps.

### Leave a review
1. Tap **Sign Up** (top right on a computer, bottom bar on a phone). Pick a username of at least 6 characters, enter your email, and choose a password of at least 8 characters.
2. Open any restroom's page and scroll to **Leave a review**.
3. Write a few words, pick a star rating, and add a photo if you'd like.
4. Tap **Post review**. Your photo appears in the restroom's gallery, and the average rating updates right away.

### Fix out-of-date information
1. Log in, open the restroom's page, and tap **Edit details**.
2. Update the hours or check or uncheck **Free to use**, **Open 24 hours** and **Baby changing table**.
3. Tap **Save Changes**.

---

## A note on accessibility information

Got2Go does not mark a restroom as wheelchair accessible on its own. Accessible and unisex information comes from [Refuge Restrooms](https://www.refugerestrooms.org/), a nonprofit database, and the app labels it **"Reported accessible"** so people know it hasn't been checked in person. Someone relying on that information deserves to know where it came from.

The site itself was built with accessibility in mind: large tap targets, a readable type size, labeled form fields, a "Skip intro" button, and the opening animation turns off automatically for anyone whose device is set to reduce motion.

---

## Built with

| Part of the app | Tool | What it does here |
|---|---|---|
| Server | **Node.js** and **Express** | Runs the app and answers each page request |
| Database | **MongoDB Atlas** with **Mongoose** | Stores restrooms, reviews and user accounts |
| Pages | **EJS** templates, **CSS**, **JavaScript** | Builds each page, with mobile-first styling and no CSS framework |
| Map | **Google Maps JavaScript API** | The interactive map, pins and pop-ups |
| Accounts | **Passport.js**, **bcrypt**, **express-session** | Sign-up, log-in, and passwords stored as secure hashes, never as plain text |
| Photos | **Multer** and **Cloudinary** | Uploads review photos and converts iPhone photos (HEIC) to JPG |
| Restroom data | **Refuge Restrooms API** | The starting list of public restrooms in Boston |
| Intro animation | **GSAP ScrollTrigger** | The Boston neighborhood map that draws itself as you scroll |
| Hosting | **Render** | Keeps the live app online |

---

## How it works

**In plain terms:** When you open the map, your browser asks the Got2Go server for every restroom it knows about, and the server pulls them from the database and sends them back as pins. When you post a review, the server saves it, uploads your photo, and recalculates that restroom's average rating. When you sort by "nearest to me," the server measures the distance from you to every restroom and lists the closest first.

**For developers:** The app follows the **MVC** (Model, View, Controller) pattern:

- **Models** (`models/`) define the data: `Restroom`, `Review` and `User`.
- **Views** (`views/`) are EJS templates with shared partials for the header, footer and mobile bottom navigation.
- **Controllers** (`controllers/`) hold the logic for each page, and **routes** (`routes/`) connect each URL to its controller.

A few details worth pointing out:

- **Nearest-to-me sorting** uses the **Haversine formula**, which measures distance over the curve of the Earth, to compute the miles from the user to each restroom.
- **The map loads its pins from a small JSON endpoint** (`GET /api/restrooms`) that sends only the name, address and coordinates, so the map stays fast.
- **Seed data is imported once, not fetched on every visit.** `npm run import` pulls restrooms from Refuge Restrooms and saves them to MongoDB. Running it again updates Refuge's own fields without overwriting details that users have edited.
- **Ratings are stored on each restroom** (average and count) and recalculated whenever a review is added or deleted, so list pages don't have to add up every review each time.
- **Permissions are checked on the server**, not just hidden in the page. You must be logged in to review or edit, and only a review's author can delete it, which also removes its photo from Cloudinary.
- **Editing is limited on purpose.** The server only accepts changes to hours, cost, 24-hour status and changing table. Users can't rename a restroom or move it.

---

## Challenges and what I learned

- **The 9,480-mile bug.** My first version of "nearest to me" said a restroom down the street was 9,480 miles away. I had passed latitude and longitude into the distance formula in the wrong order. It taught me to test with a location I already know the answer for.
- **Empty values aren't always "nothing."** When someone blocks location access, the form sends an empty value, and JavaScript turns an empty value into the number 0. That would measure distances from a point off the coast of Africa. I learned to check that a value exists before converting it.
- **Protecting user edits from the importer.** Re-importing data from Refuge was wiping out changing-table info that users had corrected. I split the import so Refuge only updates the fields it owns.
- **iPhone photos.** iPhones save photos as HEIC, which many browsers can't show. Photos are converted to JPG during upload so everyone can see them.
- **Being honest about data.** I chose to label accessibility as "Reported" and credit the source instead of presenting unverified information as fact.

---

## What's next

- **Favorites:** save restrooms to your profile with one tap
- **Verified accessibility details** from in-person visits (door width, grab bars, step-free entrance)
- **Search by neighborhood, city or ZIP code**
- **More cities**, starting with Newton, Waltham and Burlington
- **Like helpful reviews**
- **Add a new restroom** directly from the app

---

## Run it on your own computer (for developers)

**You'll need:** [Node.js](https://nodejs.org/) (version 18 or newer), a free [MongoDB Atlas](https://www.mongodb.com/atlas) database, a [Google Maps API key](https://developers.google.com/maps/documentation/javascript/get-api-key), and a free [Cloudinary](https://cloudinary.com/) account.

1. **Download the code**
   ```bash
   git clone <https://github.com/smayanja3/restroomDemoDay.git>
   cd restroom-finder
   ```

2. **Install the packages**
   ```bash
   npm install
   ```

3. **Add your keys.** Create a file named `.env` in the main folder:
   ```
   MONGODB_URI=your_mongodb_connection_string
   SESSION_SECRET=any_long_random_phrase
   GOOGLE_MAPS_API_KEY=your_google_maps_key
   CLOUD_NAME=your_cloudinary_cloud_name
   API_KEY=your_cloudinary_api_key
   API_SECRET=your_cloudinary_api_secret
   ```
   This file is listed in `.gitignore`, so your keys are never uploaded to GitHub.

4. **Load the Boston restrooms into your database** (only needed once)
   ```bash
   npm run import
   ```

5. **Start the app**
   ```bash
   npm run dev
   ```
   Then open [http://localhost:6030](http://localhost:6030) in your browser.

### Project structure

```
server.js          Starts the app and connects everything
config/            Database connection and log-in setup
models/            Restroom, Review and User data
controllers/       The logic behind each page
routes/            Which URL goes to which controller
middleware/        Log-in checks, photo uploads, Cloudinary
views/             Page templates (EJS) and shared partials
public/            CSS, browser JavaScript, fonts and images
scripts/           Data import from Refuge Restrooms
```

---

## Credits

- Restroom locations from [Refuge Restrooms](https://www.refugerestrooms.org/)
- Intro animation adapted from "Istanbul — GSAP ScrollTrigger" by [Mert Cukuren](https://codepen.io/knyttneve/pen/zYrZwVo) (MIT License)
- Boston neighborhood map data from Code for Germany's click_that_hood project

---