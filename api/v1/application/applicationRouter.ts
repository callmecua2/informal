import expressRouter from "../auth/authRouter";
import { createApplication } from "./create";

expressRouter.post("/create", createApplication)

export default expressRouter