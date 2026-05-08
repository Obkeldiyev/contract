import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import oneIdRoutes from "./routes/oneid.routes";

const app = express();

app.set("trust proxy", 1);

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
  cors({
    origin: ["https://contract.polito.uz"],
    credentials: true
  })
);

app.use(
  rateLimit({
    windowMs: 60 * 1000,
    limit: 60
  })
);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Contract OneID Auth API is running"
  });
});

app.use("/auth/oneid", oneIdRoutes);

export default app;