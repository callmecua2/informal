import { expressRouter } from "../../..";
import { createApplication } from "./create";

expressRouter.post("/create", createApplication)

export default expressRouter