const Restroom = require('../models/restroom')
const Review = require('../models/review')

//Haversine formula (distance between user and the restroom)

function distanceinMiles(lat1, lng1, lat2, lng2){
    const R = 3958.8    // <-- earth radius in miles
    const toRad = deg => deg * Math.PI/ 180  // <-- deg -> radius
    const dLat = toRad(lat2 -lat1)
    const dLng = toRad(lng2 -lng1)
    const a = Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2
    return 2 * R * Math.asin(Math.sqrt(a))
}

module.exports = {
    index: async (req, res) => {
        console.log('query', req.query)
        try {
            //empty filter 
            const filter = {}

            // only add ifFree is the checkedbox was checked
            if(req.query.isFree === 'true'){
                filter.isFree = true
            }
            if(req.query.babyChanging === 'true'){
                filter.babyChanging = true
            }

            const sortBy = {}

            if(req.query.sort === 'rating'){
                sortBy.avgRating = -1
            }

            let restrooms = await Restroom.find(filter).sort(sortBy).lean() // <- returns every restrooms need to filter 
            
            // sorting by distance, 

            const lat = Number(req.query.lat)
            const lng = Number(req.query.lng)

            if(req.query.sort === 'nearest' && !isNaN(lat) && !isNaN(lng)){
                restrooms = restrooms
                .filter(r => r.lat != null && r.lng != null)
                .map(r => ({...r, distance: distanceinMiles(lat, lng, r.lat, r.lng)}))
                .sort((a,b) => a.distance - b.distance)
            }

            //console.log('filter', filter)

            res.render('restrooms', { restrooms, query: req.query })
        } catch (err) {
            console.log(err.message)
            res.status(500).send('Something went wrong')
        }
    },

    // newForm: (req, res) => {
    //     res.render('new')
    // },
    // no async because this map doesnt talk to the mongoDB the db same as newForm ^^^
    // add boston as home location figure out in map.js or else where....
    map: (req, res) => {
        res.render('map', { apiKey: process.env.GOOGLE_MAPS_API_KEY })
    },

    editForm: async (req, res) => {
        try {
            const restroom = await Restroom.findById(req.params.id)
            if (!restroom) {
                return res.redirect('/restrooms')
            }
            res.render('edit', { restroom })
        } catch (err) {
            console.log(err.message)
            res.redirect('/restrooms')
        }
    },

    show: async (req, res) => {
        try {
            const restroom = await Restroom.findById(req.params.id)
            if (!restroom) {
                return res.redirect('/restrooms')
            }
            const reviews = await Review.find({ restroom: req.params.id })
                .populate('author', 'username') // only pulls out username our of author = user._id
                .sort({ createdAt: "desc" }).lean()

            //gallery of all the images from users review
            const photos = reviews.filter(review => review.image)

            res.render('showOne', {
                restroom: restroom,
                photos: photos,
                reviews: reviews,
            });
        } catch (err) {
            console.log(err.message)
            res.redirect('/restrooms')
        }
    },

    // create: async (req, res) => {
    //     try {
    //         console.log(req.body)
    //         const restroom = await Restroom.create(req.body)
    //         res.redirect(`/restrooms/${restroom._id}`)
    //     }
    //     catch (err) {
    //         console.log(err.message)
    //         res.redirect('/restrooms')
    //     }
    // },

    update: async (req, res) => {
        try {
            console.log('Put to body:', req.body)
            //destructuring - same as Promise.all (pulls out the alues i want)
            const { isFree, is24Hours, hours, babyChanging } = req.body

            await Restroom.findByIdAndUpdate(
                req.params.id,
                { isFree, is24Hours, hours, babyChanging },
                { runValidators: true }
            )

            res.json({ message: 'Updated' })
        } catch (err) {
            console.log(err.message)
            res.status(400).json({ error: err.message })
        }
    },
    // delete is a reversed word in js so we use destroy instead
    // destroy: async (req, res) => {
    //     try {
    //         console.log('Deleted Restroom:', req.params.id)
    //         await Restroom.findByIdAndDelete(req.params.id)
    //         res.json({ message: 'Deleted' })
    //     } catch (err){
    //         res.status(400).json({ error: err.message })
    //     }
    // },
}

// removed destroy -> create -> new because they are NA but will use later for comments so i didnt delte them for now