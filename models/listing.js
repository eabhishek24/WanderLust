const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./reviews.js");
const User = require("./user.js");

const listingSchema = new Schema({
    title: {
        type: String,
        required: true, // Fixed typo
    },
    description: String,

    image: {
        url: String,
        filename: String,
    },

    price: Number,
    location: String,
    country: String,
    category: {
        type: String,
        enum: ['trending', 'rooms', 'iconic-cities', 'farms', 'arctic', 'mountains', 'castles', 'amazing-pools', 'camping'],
        required: true,
        default: 'rooms'
    },
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Reviews",
        }
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
});

listingSchema.post("findOneAndDelete", async(listing)=>{
   if(listing){ 
    await Review.deleteMany({_id : {$in: listing.reviews}});
   }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;