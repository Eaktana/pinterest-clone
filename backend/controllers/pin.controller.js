import Pin from "../models/pin.model.js"

export const getPins = async (req, res) => {
    const pins = await pinModel.find()

    res.status(200).json(pins)
}