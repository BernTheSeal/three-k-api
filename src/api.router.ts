import { Router } from "express";

import { authRouter } from "@/modules/auth";
import { wordRouter } from "@/modules/word";
import { userWordRouter } from "@/modules/userWord";
import { sentenceRouter } from "@/modules/sentence";
import { userRouter } from "@/modules/user";
import { feedRouter } from "@/modules/feed";
import { sentenceReactionRouter } from "@/modules/sentenceReaction";

const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/words", wordRouter);
apiRouter.use("/users", userRouter);
apiRouter.use("/users", userWordRouter);
apiRouter.use("/sentences", sentenceRouter);
apiRouter.use("/sentences", sentenceReactionRouter);
apiRouter.use("/feed", feedRouter);

export default apiRouter;
