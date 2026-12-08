import { Router } from "express";

import { authRouter } from "@/modules/auth";
import { wordRouter } from "@/modules/word";
import { userWordRouter } from "@/modules/userWord";
import { sentenceRouter } from "@/modules/sentence";

const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/words", wordRouter);
apiRouter.use("/users", userWordRouter);
apiRouter.use("/sentences", sentenceRouter);

export default apiRouter;
