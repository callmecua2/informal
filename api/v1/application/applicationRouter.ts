import expressRouter from "../auth/authRouter";
import { createApplication } from "./create";
import { applicationWatch } from "./application";


expressRouter.post("/create", createApplication)
expressRouter.get("/:id/applications", applicationWatch)

export default expressRouter