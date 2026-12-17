import { aggregations, defineQuery } from "@metabase/embedding-sdk-react/data-app";

import { film } from "./metabase.schema";

export const movieCount = defineQuery({
  entityId: "Nbr-DGRgiWXXiDqV1ZUa5",
  source: film,
  aggregations: [aggregations.count({ name: "movies" })],
});
