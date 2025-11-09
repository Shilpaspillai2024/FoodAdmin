import mongoose from'mongoose'

const connectDb=async():Promise<void>=>{
    const uri=process.env.MONGO_URI

    if(!uri){
        console.error('MONGO URI is not set in env')
        process.exit(1)
    }
    try {
        await mongoose.connect(uri)
        console.log("Mongodb connected")
    } catch (error) {
        console.error("db connection error")
        process.exit(1)
    }
}

export default connectDb;