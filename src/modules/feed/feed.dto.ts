import { AuthHandler } from "@/shared/types/requestHandler.type";
import { FeedDto } from "./feed.validator";

export type Discover = AuthHandler<FeedDto>;
export type Me = AuthHandler<FeedDto>;
