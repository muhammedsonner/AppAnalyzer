import appsMetadata from "./apps_metadata.json";
import { normalizeApplication } from "../utils/normalizeApplication";

export const applications = appsMetadata.map(normalizeApplication);
