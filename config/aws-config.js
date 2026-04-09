const AWS = require("aws-sdk");

const s3 = new AWS.S3({
  endpoint: "https://tanned-flail-change.ngrok-free.dev", // 🔥 replace with your current ngrok URL
  accessKeyId: "admin",                      // your MinIO username
  secretAccessKey: "password123",            // your MinIO password
  s3ForcePathStyle: true,                    // VERY IMPORTANT for MinIO
  signatureVersion: "v4",
});

const S3_BUCKET = "gitproject"; // your bucket name

module.exports = { s3, S3_BUCKET };