
import jwt from "jsonwebtoken";

const authDoctor = async (req, res, next) => {
  try {
    const { dtoken } = req.headers;

    if (!dtoken) {
      return res.json({
        success: false,
        message: "Not Authorized Login Again"
      });
    }

    const token_decode = jwt.verify(dtoken, process.env.JWT_SECRET);

    req.body = req.body || {};
    req.body.docId = token_decode.id;

    console.log("Decoded Doctor ID:", token_decode.id);

    next();

  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

export default authDoctor;
