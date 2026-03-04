//ONE - FEW RELATIONSHIP in Mongoose

const mongoose = require("mongoose");

const Schema = mongoose.Schema;

main()
    .then(() => console.log("Conection Successful!!!"))
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/MongooseRelationsDemo');
}

//Schema
const userSchema = new Schema({
    //Parent Document
    username : String,
    addresses : [
        //Child Document
        {
            _id : false,
            location : String,
            city : String
        },
    ]
});

const User = mongoose.model("User",userSchema);

const addUsers = async () => {
    let user1 = new User({
        username : "Pattyyyyyy",
        addresses : [
            {
                location : "Australia",
                city : "Brisbane"
            },
        ]
    });

    user1.addresses.push({location : "India",city:"Hyderabad"});
    let result = await user1.save();
    console.log(result);
};

addUsers();