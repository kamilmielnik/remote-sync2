import { type MetabaseCard, StaticQuestion } from "@metabase/embedding-sdk-react";
import { useMetabaseQueryObject } from "@metabase/embedding-sdk-react/data-app";
import { useMemo } from "react";

import { errorMessage } from "../lib/errorMessage";
import { movieCount } from "../metabase.queries";

export function MovieCount() {
  const { error, isLoading, query } = useMetabaseQueryObject(movieCount);
  const card = useMemo(() => ({ query, visualization: "scalar" }) satisfies MetabaseCard, [query]);

  return (
    <section
      aria-labelledby="movie-count-heading"
      style={{
        background: "white",
        border: "1px solid #e3e8ee",
        borderRadius: 12,
        maxWidth: 360,
        padding: 16,
      }}
    >
      <h2 id="movie-count-heading" style={{ color: "#4b5563", fontSize: 16, margin: "0 0 8px" }}>
        Number of movies
      </h2>

      {error ? (
        <p role="alert" style={{ color: "#b3261e", margin: 0 }}>
          {errorMessage(error)}
        </p>
      ) : isLoading || !query ? (
        <p style={{ color: "#6b7280", margin: 0 }}>Loading…</p>
      ) : (
        <StaticQuestion card={card} height={120} />
      )}
    </section>
  );
}
